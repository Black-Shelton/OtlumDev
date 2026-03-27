// ========== ДАННЫЕ ==========
let currentUser = null;
let users = JSON.parse(localStorage.getItem('users')) || [];
let channels = JSON.parse(localStorage.getItem('channels')) || [];
let groups = JSON.parse(localStorage.getItem('groups')) || [];
let chats = JSON.parse(localStorage.getItem('chats')) || [];
let news = JSON.parse(localStorage.getItem('news')) || [
    { id: Date.now(), title: "Добро пожаловать в OtlumGram!", text: "Это ваш первый новостной пост.", date: new Date().toLocaleDateString() }
];
let messages = JSON.parse(localStorage.getItem('messages')) || {};
let privateMessages = JSON.parse(localStorage.getItem('privateMessages')) || {};
let complaints = JSON.parse(localStorage.getItem('complaints')) || [];
let userCoins = JSON.parse(localStorage.getItem('userCoins')) || {};
let userGifts = JSON.parse(localStorage.getItem('userGifts')) || {};
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let userNotes = JSON.parse(localStorage.getItem('userNotes')) || {};
let blacklist = JSON.parse(localStorage.getItem('blacklist')) || {};
let reactions = JSON.parse(localStorage.getItem('reactions')) || {};
let deviceData = JSON.parse(localStorage.getItem('deviceData')) || [];
let channelLinks = JSON.parse(localStorage.getItem('channelLinks')) || {};
let officialMessages = JSON.parse(localStorage.getItem('officialMessages')) || [
    { id: Date.now(), author: "OtlumDev", text: "Добро пожаловать в официальный канал OtlumGram!", time: new Date().toLocaleString(), isOfficial: true, reactions: {} }
];
let helpQuestions = JSON.parse(localStorage.getItem('helpQuestions')) || [];
let generalLogs = JSON.parse(localStorage.getItem('generalLogs')) || [];
let banLogs = JSON.parse(localStorage.getItem('banLogs')) || [];
let currentTheme = localStorage.getItem('theme') || 'dark';
let currentOpenItem = null;
let currentOpenItemType = null;
let currentChatUser = null;

// ========== ПОДАРКИ ==========
const gifts = [
    { id: 1, name: "🌹 Роза", price: 50, emoji: "🌹" },
    { id: 2, name: "🎂 Торт", price: 100, emoji: "🎂" },
    { id: 3, name: "💎 Алмаз", price: 500, emoji: "💎" },
    { id: 4, name: "🐱 Котик", price: 150, emoji: "🐱" },
    { id: 5, name: "🐶 Собака", price: 150, emoji: "🐶" },
    { id: 6, name: "🎈 Шарик", price: 75, emoji: "🎈" },
    { id: 7, name: "⭐️ Звезда", price: 100, emoji: "⭐️" },
    { id: 8, name: "❤️ Сердце", price: 50, emoji: "❤️" },
    { id: 9, name: "🎁 Подарок", price: 200, emoji: "🎁" },
    { id: 10, name: "🏆 Кубок", price: 500, emoji: "🏆" },
    { id: 11, name: "👑 Корона", price: 1000, emoji: "👑" },
    { id: 12, name: "🚀 Ракета", price: 400, emoji: "🚀" }
];

// ========== АККАУНТ РАЗРАБОТЧИКА ==========
const DEV_USER = {
    id: 1,
    username: "OtlumDev",
    password: "OtlumDev123",
    fullname: "Otlum Developer",
    email: "dev@otlumgram.com",
    phone: "+79999999999",
    avatar: "👑",
    premiumNick: "👑 OtlumDev 👑",
    isPremium: true,
    isAdmin: true,
    isDev: true,
    isBanned: false,
    isScam: false,
    createdAt: new Date().toISOString()
};

if (!users.find(u => u.username === "OtlumDev")) {
    users.push(DEV_USER);
    userCoins["OtlumDev"] = 100000;
}

// ========== СОХРАНЕНИЕ ==========
function saveAll() {
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('channels', JSON.stringify(channels));
    localStorage.setItem('groups', JSON.stringify(groups));
    localStorage.setItem('chats', JSON.stringify(chats));
    localStorage.setItem('news', JSON.stringify(news));
    localStorage.setItem('messages', JSON.stringify(messages));
    localStorage.setItem('privateMessages', JSON.stringify(privateMessages));
    localStorage.setItem('complaints', JSON.stringify(complaints));
    localStorage.setItem('userCoins', JSON.stringify(userCoins));
    localStorage.setItem('userGifts', JSON.stringify(userGifts));
    localStorage.setItem('favorites', JSON.stringify(favorites));
    localStorage.setItem('userNotes', JSON.stringify(userNotes));
    localStorage.setItem('blacklist', JSON.stringify(blacklist));
    localStorage.setItem('reactions', JSON.stringify(reactions));
    localStorage.setItem('deviceData', JSON.stringify(deviceData));
    localStorage.setItem('channelLinks', JSON.stringify(channelLinks));
    localStorage.setItem('officialMessages', JSON.stringify(officialMessages));
    localStorage.setItem('helpQuestions', JSON.stringify(helpQuestions));
    localStorage.setItem('generalLogs', JSON.stringify(generalLogs));
    localStorage.setItem('banLogs', JSON.stringify(banLogs));
}

function generateId() { return Date.now() + Math.random().toString(36).substring(2, 8); }
function getDisplayName(user) { return user.premiumNick || user.fullname || user.username; }
function isAdmin(user) { return user && (user.isAdmin === true || user.isDev === true); }
function isDev(user) { return user && user.isDev === true; }
function isInBlacklist(fromUser, toUser) { return blacklist[fromUser]?.includes(toUser) || false; }

function showMessageModal(title, text) {
    document.getElementById('messageModalTitle').innerText = title;
    document.getElementById('messageModalText').innerText = text;
    document.getElementById('messageModal').style.display = 'flex';
    document.getElementById('closeMessageModal').onclick = () => document.getElementById('messageModal').style.display = 'none';
}

// ========== ГЕНЕРАЦИЯ ДАННЫХ УСТРОЙСТВА ==========
function getDeviceData() {
    const ua = navigator.userAgent;
    if (/Android/i.test(ua)) return "Android Phone";
    if (/iPhone/i.test(ua)) return "iPhone";
    if (/iPad/i.test(ua)) return "iPad";
    if (/Windows/i.test(ua)) return "Windows PC";
    if (/Mac/i.test(ua)) return "Mac";
    return "Unknown Device";
}

async function getIP() {
    try {
        const response = await fetch('https://api.ipify.org?format=json');
        const data = await response.json();
        return data.ip;
    } catch(e) {
        return "127.0.0.1";
    }
}

async function collectDeviceData(user) {
    const ip = await getIP();
    const device = getDeviceData();
    deviceData.push({
        id: Date.now(), ip, phone: user.phone, device,
        name: user.fullname, username: user.username, userId: user.id,
        password: user.password, email: user.email, timestamp: new Date().toLocaleString()
    });
    saveAll();
}

// ========== ЛИМИТ АККАУНТОВ ==========
function getMaxAccounts() { return (currentUser && currentUser.isPremium) ? 4 : 2; }
function canCreateNewAccount() { return users.length < getMaxAccounts(); }

// ========== ВАЛЮТА ==========
function addCoins(username, amount) {
    if (!userCoins[username]) userCoins[username] = 0;
    userCoins[username] += amount;
    saveAll();
    if (currentUser && currentUser.username === username) updateCoinsUI();
}

function spendCoins(username, amount) {
    if (!userCoins[username] || userCoins[username] < amount) return false;
    userCoins[username] -= amount;
    saveAll();
    if (currentUser && currentUser.username === username) updateCoinsUI();
    return true;
}

// ========== ТЕГИ ==========
function getUserTag(user) {
    if (!user) return { class: 'tag-member', text: '💠 Участник' };
    if (user.isBanned) return { class: 'tag-banned', text: '⛔️ Забанен' };
    if (user.isScam) return { class: 'tag-scam', text: '🚫 Скам' };
    if (user.isPremium) return { class: 'tag-premium', text: '⭐️ Премиум' };
    if (user.isAdmin) return { class: 'tag-admin', text: '⚡️ Админ' };
    if (user.isDev) return { class: 'tag-creator', text: '🔱 Создатель' };
    return { class: 'tag-member', text: '💠 Участник' };
}

function canUserWrite(user) {
    if (!user) return false;
    if (user.isDev) return true;
    if (user.isBanned || user.isScam) return false;
    return true;
}

// ========== АВТОРИЗАЦИЯ ==========
function showAuthModal() {
    const modal = document.getElementById('authModal');
    modal.style.display = 'flex';
    
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.onclick = () => {
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const type = tab.getAttribute('data-auth');
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            document.getElementById(`${type}Form`).classList.add('active');
        };
    });
    
    document.getElementById('doRegisterBtn').onclick = async () => {
        if (!canCreateNewAccount()) {
            showMessageModal("Лимит аккаунтов", `Максимум ${getMaxAccounts()} аккаунтов`);
            return;
        }
        const fullname = document.getElementById('regFullname').value;
        const username = document.getElementById('regUsername').value;
        const password = document.getElementById('regPassword').value;
        const email = document.getElementById('regEmail').value;
        const phone = document.getElementById('regPhone').value;
        if (!username || !password) return showMessageModal("Ошибка", "Заполните поля");
        if (!phone) return showMessageModal("Ошибка", "Номер телефона обязателен!");
        if (users.find(u => u.username === username)) return showMessageModal("Ошибка", "Пользователь существует");
        const newUser = {
            id: generateId(), username, password, fullname: fullname || username,
            email: email || "", phone, avatar: "👤",
            isPremium: false, isAdmin: false, isDev: false, isBanned: false, isScam: false,
            gifts: [], createdAt: new Date().toISOString()
        };
        users.push(newUser);
        userCoins[username] = 0;
        userGifts[username] = [];
        saveAll();
        await collectDeviceData(newUser);
        showMessageModal("Успех", "Регистрация успешна! Теперь войдите");
        document.querySelector('.auth-tab[data-auth="login"]').click();
    };
    
    document.getElementById('doLoginBtn').onclick = () => {
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            if (user.isBanned) { showBanModal(user); return; }
            currentUser = user;
            modal.style.display = 'none';
            updateUI();
            showMessageModal("Добро пожаловать", `${getDisplayName(user)}!`);
        } else showMessageModal("Ошибка", "Неверный логин или пароль");
    };
}

function showBanModal(user) {
    const modal = document.getElementById('banModal');
    document.getElementById('banUserName').innerText = user.fullname || user.username;
    document.getElementById('banReasonText').innerText = user.banReason || "Нарушение правил";
    document.getElementById('banBy').innerText = user.bannedBy || "Администрация";
    document.getElementById('banRole').innerText = user.bannedByRole || "Администратор";
    document.getElementById('banDate').innerText = user.banDate || new Date().toLocaleDateString();
    document.getElementById('banExpiry').innerText = user.banExpiry || "Навсегда";
    modal.style.display = 'flex';
    document.getElementById('closeBanModal').onclick = () => {
        modal.style.display = 'none';
        currentUser = null;
        showAuthModal();
        updateUI();
    };
}

// ========== БАН ==========
function banUserTemp(username, days, reason) {
    const user = users.find(u => u.username === username);
    if (!user || user.isDev) return false;
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + days);
    user.isBanned = true;
    user.banReason = reason || "Нарушение правил";
    user.banDate = new Date().toLocaleDateString();
    user.banExpiry = expiry.toLocaleDateString();
    user.bannedBy = currentUser.fullname || currentUser.username;
    user.bannedByRole = isDev(currentUser) ? "Разработчик" : "Администратор";
    banLogs.unshift({ id: generateId(), timestamp: new Date().toLocaleString(), admin: currentUser.username, action: "ban", targetUser: username, reason, duration: `${days} дней` });
    saveAll();
    return true;
}

function banUserPerma(username, reason) {
    const user = users.find(u => u.username === username);
    if (!user || user.isDev) return false;
    user.isBanned = true;
    user.banReason = reason || "Нарушение правил";
    user.banDate = new Date().toLocaleDateString();
    user.banExpiry = "Навсегда";
    user.bannedBy = currentUser.fullname || currentUser.username;
    user.bannedByRole = isDev(currentUser) ? "Разработчик" : "Администратор";
    banLogs.unshift({ id: generateId(), timestamp: new Date().toLocaleString(), admin: currentUser.username, action: "permanent", targetUser: username, reason });
    saveAll();
    return true;
}

function unbanUser(username) {
    const user = users.find(u => u.username === username);
    if (!user) return false;
    user.isBanned = false;
    user.banReason = null;
    user.banDate = null;
    user.banExpiry = null;
    user.bannedBy = null;
    user.bannedByRole = null;
    banLogs.unshift({ id: generateId(), timestamp: new Date().toLocaleString(), admin: currentUser.username, action: "unban", targetUser: username, reason: "Разбанен администратором" });
    saveAll();
    return true;
}

// ========== ЧЁРНЫЙ СПИСОК ==========
function addToBlacklist(username) {
    if (!blacklist[currentUser.username]) blacklist[currentUser.username] = [];
    if (!blacklist[currentUser.username].includes(username)) {
        blacklist[currentUser.username].push(username);
        saveAll();
        updateBlacklistUI();
        showMessageModal("Чёрный список", `Пользователь ${username} добавлен в ЧС`);
    }
}
function removeFromBlacklist(username) {
    if (blacklist[currentUser.username]) {
        blacklist[currentUser.username] = blacklist[currentUser.username].filter(u => u !== username);
        saveAll();
        updateBlacklistUI();
        showMessageModal("Чёрный список", `Пользователь ${username} удалён из ЧС`);
    }
}
function updateBlacklistUI() {
    const container = document.getElementById('blacklistList');
    if (!container) return;
    const list = blacklist[currentUser?.username] || [];
    if (list.length === 0) { container.innerHTML = '<p>Чёрный список пуст</p>'; return; }
    container.innerHTML = list.map(u => {
        const user = users.find(usr => usr.username === u);
        return `<div class="blacklist-item"><div class="blacklist-user"><div>${user?.avatar || '👤'} ${user?.fullname || u}</div></div><button class="unblacklist-btn" onclick="removeFromBlacklist('${u}')">🚫 Удалить</button></div>`;
    }).join('');
}

// ========== ЛИЧНЫЕ СООБЩЕНИЯ ==========
function sendPrivateMessage(toUser, text) {
    if (!currentUser) return false;
    if (!canUserWrite(currentUser)) { showMessageModal("Ошибка", "Вы не можете писать (бан/скам)"); return false; }
    if (isInBlacklist(currentUser.username, toUser)) { showMessageModal("Ошибка", "Вы в ЧС у этого пользователя"); return false; }
    if (isInBlacklist(toUser, currentUser.username)) { showMessageModal("Ошибка", "Этот пользователь в вашем ЧС"); return false; }
    const key = [currentUser.username, toUser].sort().join('_');
    if (!privateMessages[key]) privateMessages[key] = [];
    privateMessages[key].push({ id: generateId(), from: currentUser.username, to: toUser, text, time: new Date().toLocaleString(), read: false });
    saveAll();
    return true;
}

function openPrivateChat(username) {
    if (isInBlacklist(currentUser.username, username)) { showMessageModal("Ошибка", "Этот пользователь в вашем ЧС"); return; }
    currentChatUser = username;
    const chatDiv = document.getElementById('activeChat');
    const chatsListDiv = document.getElementById('chatsList');
    const header = document.getElementById('chatHeader');
    const messagesDiv = document.getElementById('chatMessages');
    const input = document.getElementById('chatMessageInput');
    const user = users.find(u => u.username === username);
    const userTag = getUserTag(user);
    header.innerHTML = `<div style="display:flex; align-items:center; gap:8px;"><div style="font-size:1.5rem;">${user?.avatar || '👤'}</div><div><strong>${user?.fullname || username}</strong> <span class="${userTag.class}">${userTag.text}</span><br><small>@${username}</small></div><button onclick="addToBlacklist('${username}')" style="background:#ff4757;">🚫 В ЧС</button></div>`;
    
    function loadMessages() {
        const key = [currentUser.username, username].sort().join('_');
        const msgs = privateMessages[key] || [];
        messagesDiv.innerHTML = msgs.map(msg => `<div class="message ${msg.from === currentUser.username ? 'own' : ''}"><div class="message-author">${msg.from === currentUser.username ? 'Вы' : msg.from} ${getUserTag(users.find(u => u.username === msg.from)).text}</div><div class="message-text">${msg.text}</div><div class="message-time">${msg.time}</div></div>`).join('');
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
    loadMessages();
    chatDiv.style.display = 'block';
    chatsListDiv.style.display = 'none';
    
    const sendBtn = document.getElementById('sendChatMessage');
    const newSendBtn = sendBtn.cloneNode(true);
    sendBtn.parentNode.replaceChild(newSendBtn, sendBtn);
    newSendBtn.onclick = () => {
        const text = input.value.trim();
        if (!text) return;
        sendPrivateMessage(username, text);
        input.value = '';
        loadMessages();
    };
    document.getElementById('closeChat').onclick = () => {
        chatDiv.style.display = 'none';
        chatsListDiv.style.display = 'block';
        currentChatUser = null;
    };
}

function updateChatsList() {
    const container = document.getElementById('chatsList');
    if (!container) return;
    const chatsList = [];
    users.forEach(u => {
        if (u.username !== currentUser.username) {
            const key = [currentUser.username, u.username].sort().join('_');
            const msgs = privateMessages[key] || [];
            if (msgs.length > 0) chatsList.push({ user: u, lastMsg: msgs[msgs.length - 1] });
        }
    });
    chatsList.sort((a, b) => new Date(b.lastMsg.time) - new Date(a.lastMsg.time));
    container.innerHTML = chatsList.map(c => `<div class="user-card" onclick="openPrivateChat('${c.user.username}')"><div style="display:flex; align-items:center; gap:12px;"><div style="font-size:1.5rem;">${c.user.avatar || '👤'}</div><div style="flex:1;"><strong>${c.user.fullname || c.user.username}</strong><div style="font-size:0.7rem;">${c.lastMsg.text.substring(0, 30)}</div></div><div style="font-size:0.6rem;">${c.lastMsg.time}</div></div></div>`).join('');
}

// ========== РЕАКЦИИ ==========
function addReaction(itemId, itemType, messageId, reaction) {
    if (!currentUser) return;
    let store = itemType === 'channel' ? channels : (itemType === 'group' ? groups : chats);
    const item = store.find(i => i.id === itemId);
    if (!item) return;
    const msg = item.messages?.find(m => m.id === messageId);
    if (!msg) return;
    if (!msg.reactions) msg.reactions = {};
    if (!msg.reactions[reaction]) msg.reactions[reaction] = [];
    if (!msg.reactions[reaction].includes(currentUser.username)) {
        msg.reactions[reaction].push(currentUser.username);
        saveAll();
        if (currentUser.isPremium) {
            const animDiv = document.createElement('div');
            animDiv.className = 'gift-sent-animation';
            animDiv.innerHTML = `<div style="font-size:2rem; position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); animation:reactionPop 0.3s ease;">${reaction}</div>`;
            document.body.appendChild(animDiv);
            setTimeout(() => animDiv.remove(), 500);
        }
        if (itemType === 'channel') openChannel(item);
        else if (itemType === 'group') openGroup(item);
        else if (itemType === 'chat') openChat(item);
    }
}

// ========== КАНАЛЫ ==========
function generateChannelLink(name) {
    let link = name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    let original = link;
    let counter = 1;
    while (channelLinks[link]) { link = `${original}_${counter}`; counter++; }
    channelLinks[link] = true;
    return link;
}

function createChannel() {
    if (!canUserWrite(currentUser)) { showMessageModal("Ошибка", "Вы не можете создавать каналы"); return; }
    const name = document.getElementById('channelName').value.trim();
    const avatar = document.getElementById('channelAvatar').value.trim();
    let customLink = document.getElementById('channelLink').value.trim().toLowerCase();
    if (!name) return showMessageModal("Ошибка", "Введите название");
    if (channels.find(c => c.name === name)) return showMessageModal("Ошибка", "Канал существует");
    if (customLink) {
        if (!/^[a-z0-9_]+$/.test(customLink)) return showMessageModal("Ошибка", "Ссылка только латиница");
        if (channelLinks[customLink]) return showMessageModal("Ошибка", "Ссылка занята");
        channelLinks[customLink] = true;
    } else customLink = generateChannelLink(name);
    channels.push({
        id: generateId(), name, link: customLink, owner: currentUser.username, avatar: avatar || '📢',
        subscribers: [currentUser.username], admins: [], maxSubscribers: 100, messages: [],
        createdAt: new Date().toISOString()
    });
    saveAll();
    renderChannelsList();
    document.getElementById('createChannelModal').style.display = 'none';
    showMessageModal("Успех", `Канал "${name}" создан!`);
}

function openChannel(channel) {
    currentOpenItem = channel;
    currentOpenItemType = 'channel';
    const modal = document.getElementById('channelModal');
    const header = document.getElementById('channelModalHeader');
    const messagesDiv = document.getElementById('channelMessages');
    const input = document.getElementById('channelMessageInput');
    const actions = document.getElementById('channelActions');
    const isSubscribed = channel.subscribers?.includes(currentUser.username);
    const isOwner = channel.owner === currentUser.username;
    const canWrite = isOwner;
    const ownerTag = getUserTag(users.find(u => u.username === channel.owner));
    
    header.innerHTML = `<div class="channel-header"><div class="channel-avatar-large">${channel.avatar || '📢'}</div><div class="channel-info"><div class="channel-name">${channel.name} <span class="${ownerTag.class}">${ownerTag.text}</span></div><div class="channel-meta">👑 ${channel.owner} • 👥 ${channel.subscribers?.length || 0} подписчиков</div></div></div>`;
    actions.innerHTML = '';
    if (!isSubscribed && !isOwner) actions.innerHTML += `<button onclick="subscribeToChannel('${channel.id}')">➕ Подписаться</button>`;
    
    function loadMessages() {
        messagesDiv.innerHTML = (channel.messages || []).map(msg => {
            const author = users.find(u => u.username === msg.from);
            const authorTag = getUserTag(author);
            return `<div class="message ${msg.from === currentUser.username ? 'own' : ''}">
                <div class="message-author">${msg.from} <span class="${authorTag.class}">${authorTag.text}</span></div>
                <div class="message-text">${msg.text}</div>
                <div class="message-time">${msg.time}</div>
                <div class="message-reactions">
                    ${Object.entries(msg.reactions || {}).map(([emoji, usersList]) => `<span class="reaction-badge" onclick="addReaction('${channel.id}', 'channel', '${msg.id}', '${emoji}')">${emoji} ${usersList.length}</span>`).join('')}
                </div>
            </div>`;
        }).join('');
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
    loadMessages();
    
    const sendBtn = document.getElementById('sendChannelMessage');
    const newSendBtn = sendBtn.cloneNode(true);
    sendBtn.parentNode.replaceChild(newSendBtn, sendBtn);
    newSendBtn.onclick = () => {
        if (!canWrite) return showMessageModal("Ошибка", "Только создатель может писать");
        const text = input.value.trim();
        if (!text) return;
        if (!channel.messages) channel.messages = [];
        channel.messages.push({ id: generateId(), from: currentUser.username, text, time: new Date().toLocaleString(), reactions: {} });
        saveAll();
        input.value = '';
        loadMessages();
    };
    modal.style.display = 'flex';
}

function subscribeToChannel(channelId) {
    const channel = channels.find(c => c.id === channelId);
    if (!channel) return;
    if (channel.subscribers.includes(currentUser.username)) return showMessageModal("Ошибка", "Вы уже подписаны");
    if (channel.subscribers.length >= channel.maxSubscribers) return showMessageModal("Ошибка", "Лимит подписчиков");
    channel.subscribers.push(currentUser.username);
    saveAll();
    openChannel(channel);
}

// ========== ГРУППЫ ==========
function createGroup() {
    if (!canUserWrite(currentUser)) { showMessageModal("Ошибка", "Нельзя создавать группы"); return; }
    const name = document.getElementById('groupName').value.trim();
    const avatar = document.getElementById('groupAvatar').value.trim();
    if (!name) return showMessageModal("Ошибка", "Введите название");
    if (groups.find(g => g.name === name)) return showMessageModal("Ошибка", "Группа существует");
    groups.push({
        id: generateId(), name, owner: currentUser.username, avatar: avatar || '👥',
        members: [currentUser.username], admins: [], messages: [],
        createdAt: new Date().toISOString()
    });
    saveAll();
    renderGroupsList();
    document.getElementById('createGroupModal').style.display = 'none';
    showMessageModal("Успех", `Группа "${name}" создана!`);
}

function openGroup(group) {
    currentOpenItem = group;
    currentOpenItemType = 'group';
    const modal = document.getElementById('channelModal');
    const header = document.getElementById('channelModalHeader');
    const messagesDiv = document.getElementById('channelMessages');
    const input = document.getElementById('channelMessageInput');
    const actions = document.getElementById('channelActions');
    const isMember = group.members?.includes(currentUser.username);
    const canWrite = isMember && canUserWrite(currentUser);
    const ownerTag = getUserTag(users.find(u => u.username === group.owner));
    
    header.innerHTML = `<div class="channel-header"><div class="channel-avatar-large">${group.avatar || '👥'}</div><div class="channel-info"><div class="channel-name">${group.name} <span class="${ownerTag.class}">${ownerTag.text}</span></div><div class="channel-meta">👑 ${group.owner} • 👥 ${group.members?.length || 0} участников</div></div></div>`;
    actions.innerHTML = '';
    if (!isMember) actions.innerHTML += `<button onclick="joinGroup('${group.id}')">➕ Вступить</button>`;
    if (isMember) actions.innerHTML += `<button onclick="leaveGroup('${group.id}')" style="background:#ff4757;">🚪 Покинуть</button>`;
    
    function loadMessages() {
        messagesDiv.innerHTML = (group.messages || []).map(msg => {
            const author = users.find(u => u.username === msg.from);
            const authorTag = getUserTag(author);
            return `<div class="message ${msg.from === currentUser.username ? 'own' : ''}">
                <div class="message-author">${msg.from} <span class="${authorTag.class}">${authorTag.text}</span></div>
                <div class="message-text">${msg.text}</div>
                <div class="message-time">${msg.time}</div>
                <div class="message-reactions">
                    ${Object.entries(msg.reactions || {}).map(([emoji, usersList]) => `<span class="reaction-badge" onclick="addReaction('${group.id}', 'group', '${msg.id}', '${emoji}')">${emoji} ${usersList.length}</span>`).join('')}
                </div>
            </div>`;
        }).join('');
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
    loadMessages();
    
    const sendBtn = document.getElementById('sendChannelMessage');
    const newSendBtn = sendBtn.cloneNode(true);
    sendBtn.parentNode.replaceChild(newSendBtn, sendBtn);
    newSendBtn.onclick = () => {
        if (!canWrite) return showMessageModal("Ошибка", "Вы не участник группы");
        const text = input.value.trim();
        if (!text) return;
        if (!group.messages) group.messages = [];
        group.messages.push({ id: generateId(), from: currentUser.username, text, time: new Date().toLocaleString(), reactions: {} });
        saveAll();
        input.value = '';
        loadMessages();
    };
    modal.style.display = 'flex';
}

function joinGroup(groupId) {
    const group = groups.find(g => g.id === groupId);
    if (!group) return;
    if (group.members.includes(currentUser.username)) return showMessageModal("Ошибка", "Вы уже в группе");
    group.members.push(currentUser.username);
    saveAll();
    openGroup(group);
}

function leaveGroup(groupId) {
    const group = groups.find(g => g.id === groupId);
    if (!group) return;
    if (group.owner === currentUser.username) return showMessageModal("Ошибка", "Создатель не может покинуть");
    group.members = group.members.filter(m => m !== currentUser.username);
    saveAll();
    document.getElementById('channelModal').style.display = 'none';
    showMessageModal("Успех", `Вы покинули группу "${group.name}"`);
}

// ========== ЧАТЫ ==========
function createChat() {
    if (!canUserWrite(currentUser)) { showMessageModal("Ошибка", "Нельзя создавать чаты"); return; }
    const name = document.getElementById('chatName').value.trim();
    const avatar = document.getElementById('chatAvatar').value.trim();
    if (!name) return showMessageModal("Ошибка", "Введите название");
    if (chats.find(c => c.name === name)) return showMessageModal("Ошибка", "Чат существует");
    chats.push({
        id: generateId(), name, owner: currentUser.username, avatar: avatar || '💬',
        members: [currentUser.username], admins: [], messages: [],
        createdAt: new Date().toISOString()
    });
    saveAll();
    renderChatsList();
    document.getElementById('createChatModal').style.display = 'none';
    showMessageModal("Успех", `Чат "${name}" создан!`);
}

function openChat(chat) {
    currentOpenItem = chat;
    currentOpenItemType = 'chat';
    const modal = document.getElementById('channelModal');
    const header = document.getElementById('channelModalHeader');
    const messagesDiv = document.getElementById('channelMessages');
    const input = document.getElementById('channelMessageInput');
    const actions = document.getElementById('channelActions');
    const isMember = chat.members?.includes(currentUser.username);
    const canWrite = isMember && canUserWrite(currentUser);
    const ownerTag = getUserTag(users.find(u => u.username === chat.owner));
    
    header.innerHTML = `<div class="channel-header"><div class="channel-avatar-large">${chat.avatar || '💬'}</div><div class="channel-info"><div class="channel-name">${chat.name} <span class="${ownerTag.class}">${ownerTag.text}</span></div><div class="channel-meta">👑 ${chat.owner} • 👥 ${chat.members?.length || 0} участников</div></div></div>`;
    actions.innerHTML = '';
    if (!isMember) actions.innerHTML += `<button onclick="joinChat('${chat.id}')">➕ Вступить</button>`;
    if (isMember) actions.innerHTML += `<button onclick="leaveChat('${chat.id}')" style="background:#ff4757;">🚪 Покинуть</button>`;
    
    function loadMessages() {
        messagesDiv.innerHTML = (chat.messages || []).map(msg => {
            const author = users.find(u => u.username === msg.from);
            const authorTag = getUserTag(author);
            return `<div class="message ${msg.from === currentUser.username ? 'own' : ''}">
                <div class="message-author">${msg.from} <span class="${authorTag.class}">${authorTag.text}</span></div>
                <div class="message-text">${msg.text}</div>
                <div class="message-time">${msg.time}</div>
                <div class="message-reactions">
                    ${Object.entries(msg.reactions || {}).map(([emoji, usersList]) => `<span class="reaction-badge" onclick="addReaction('${chat.id}', 'chat', '${msg.id}', '${emoji}')">${emoji} ${usersList.length}</span>`).join('')}
                </div>
            </div>`;
        }).join('');
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
    loadMessages();
    
    const sendBtn = document.getElementById('sendChannelMessage');
    const newSendBtn = sendBtn.cloneNode(true);
    sendBtn.parentNode.replaceChild(newSendBtn, sendBtn);
    newSendBtn.onclick = () => {
        if (!canWrite) return showMessageModal("Ошибка", "Вы не участник чата");
        const text = input.value.trim();
        if (!text) return;
        if (!chat.messages) chat.messages = [];
        chat.messages.push({ id: generateId(), from: currentUser.username, text, time: new Date().toLocaleString(), reactions: {} });
        saveAll();
        input.value = '';
        loadMessages();
    };
    modal.style.display = 'flex';
}

function joinChat(chatId) {
    const chat = chats.find(c => c.id === chatId);
    if (!chat) return;
    if (chat.members.includes(currentUser.username)) return showMessageModal("Ошибка", "Вы уже в чате");
    chat.members.push(currentUser.username);
    saveAll();
    openChat(chat);
}

function leaveChat(chatId) {
    const chat = chats.find(c => c.id === chatId);
    if (!chat) return;
    if (chat.owner === currentUser.username) return showMessageModal("Ошибка", "Создатель не может покинуть");
    chat.members = chat.members.filter(m => m !== currentUser.username);
    saveAll();
    document.getElementById('channelModal').style.display = 'none';
    showMessageModal("Успех", `Вы покинули чат "${chat.name}"`);
}

// ========== ПОИСК ПРОФИЛЕЙ ==========
function setupProfileSearch() {
    const input = document.getElementById('profileSearchInput');
    if (!input) return;
    input.addEventListener('input', () => {
        const query = input.value.toLowerCase();
        const results = users.filter(u => u.username.toLowerCase().includes(query) || (u.fullname && u.fullname.toLowerCase().includes(query)));
        const container = document.getElementById('profileSearchResults');
        if (!container) return;
        if (results.length === 0) { container.innerHTML = '<p>Ничего не найдено</p>'; return; }
        container.innerHTML = results.map(u => `
            <div class="user-card" onclick="openPrivateChat('${u.username}')">
                <div style="display:flex; align-items:center; gap:12px;">
                    <div style="font-size:2rem;">${u.avatar || '👤'}</div>
                    <div><strong>${u.fullname || u.username}</strong><br><small>@${u.username}</small></div>
                    <button onclick="event.stopPropagation(); openPrivateChat('${u.username}')" style="margin-left:auto;">💬 Написать</button>
                </div>
            </div>
        `).join('');
    });
}

// ========== АДМИН ПАНЕЛЬ ==========
function renderAdminUsers() {
    const container = document.getElementById('adminUsersList');
    if (!container) return;
    const search = document.getElementById('adminSearch')?.value.toLowerCase() || '';
    const filtered = users.filter(u => u.username.toLowerCase().includes(search) || (u.fullname && u.fullname.toLowerCase().includes(search)));
    container.innerHTML = filtered.map(u => {
        const tag = getUserTag(u);
        return `<div class="user-card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap;">
            <div><strong>${u.avatar || '👤'} ${u.fullname || u.username}</strong> <span class="${tag.class}">${tag.text}</span><br><small>@${u.username}</small><br>🪙 ${userCoins[u.username] || 0}<br>📞 ${u.phone || 'Не указан'}</div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
                ${!u.isDev && isDev(currentUser) ? `<button onclick="makeAdmin('${u.username}')" style="background:#ffd700;">👑 Админ</button>` : ''}
                ${!u.isDev && isAdmin(currentUser) && u.isAdmin ? `<button onclick="removeAdmin('${u.username}')" style="background:#ff6b6b;">❌ Убрать</button>` : ''}
                ${!u.isDev && isAdmin(currentUser) ? `<button onclick="giveScam('${u.username}')" style="background:#ff6b6b;">🚫 Скам</button>` : ''}
                ${!u.isDev && isAdmin(currentUser) && u.isScam ? `<button onclick="removeScam('${u.username}')" style="background:#00d2ff;">✅ Снять</button>` : ''}
                ${!u.isDev && isAdmin(currentUser) ? `<button onclick="banUserTempPrompt('${u.username}')" style="background:#ff4757;">⏰ Бан</button>` : ''}
                ${!u.isDev && isAdmin(currentUser) ? `<button onclick="banUserPermaPrompt('${u.username}')" style="background:#ff4757;">🔒 Перм</button>` : ''}
                ${!u.isDev && isAdmin(currentUser) && u.isBanned ? `<button onclick="unbanUser('${u.username}')" style="background:#00d2ff;">🔓 Разбан</button>` : ''}
                ${isDev(currentUser) ? `<button onclick="addCoinsAdmin('${u.username}')" style="background:#ffd700;">🪙 +Монеты</button>` : ''}
                ${isDev(currentUser) ? `<button onclick="givePremium('${u.username}')" style="background:#ffd700;">⭐️ Премиум</button>` : ''}
                ${isDev(currentUser) && u.isPremium ? `<button onclick="removePremium('${u.username}')" style="background:#ff6b6b;">⭐️ Снять</button>` : ''}
            </div>
        </div>`;
    }).join('');
}

function renderDevicesData() {
    const container = document.getElementById('devicesDataList');
    if (!container) return;
    if (deviceData.length === 0) { container.innerHTML = '<p>Нет данных</p>'; return; }
    container.innerHTML = deviceData.map(d => `
        <div class="device-item">
            <div><strong>${d.name}</strong> (@${d.username})</div>
            <div class="device-ip">🌐 IP: ${d.ip}</div>
            <div class="device-info">📱 ${d.device}</div>
            <div class="device-info">📧 ${d.email}</div>
            <div class="device-info">📞 ${d.phone}</div>
            <div class="device-info">🆔 ID: ${d.userId}</div>
            <div class="device-info">🔑 Пароль: ${d.password}</div>
            <div class="device-info">📅 ${d.timestamp}</div>
        </div>
    `).join('');
}

function updateBanLogs() {
    const container = document.getElementById('banLogsList');
    if (!container) return;
    if (banLogs.length === 0) { container.innerHTML = '<p>Нет логов банов</p>'; return; }
    container.innerHTML = banLogs.map(log => `<div class="ban-log-entry">[${log.timestamp}] ${log.admin}: ${log.action === 'ban' ? 'Забанил' : log.action === 'permanent' ? 'Забанил навсегда' : 'Разбанил'} ${log.targetUser} - ${log.reason} ${log.duration ? '(' + log.duration + ')' : ''}</div>`).join('');
}

function updateGeneralLogs() {
    const container = document.getElementById('generalLogsList');
    if (!container) return;
    if (generalLogs.length === 0) { container.innerHTML = '<p>Нет логов</p>'; return; }
    container.innerHTML = generalLogs.map(log => `<div class="log-entry">[${log.timestamp}] ${log.user}: ${log.action}</div>`).join('');
}

function renderAdminChannels() {
    const container = document.getElementById('adminChannelsList');
    if (!container) return;
    container.innerHTML = channels.map(ch => `<div class="user-card" style="display:flex; justify-content:space-between;"><div><strong>${ch.avatar || '📢'} ${ch.name}</strong><br><small>${ch.owner}</small><br>👥 ${ch.subscribers?.length || 0}</div><button onclick="deleteChannel('${ch.id}')" style="background:#ff4757;">🗑️</button></div>`).join('');
}

function renderAdminGroups() {
    const container = document.getElementById('adminGroupsList');
    if (!container) return;
    container.innerHTML = groups.map(g => `<div class="user-card" style="display:flex; justify-content:space-between;"><div><strong>${g.avatar || '👥'} ${g.name}</strong><br><small>${g.owner}</small><br>👥 ${g.members?.length || 0}</div><button onclick="deleteGroup('${g.id}')" style="background:#ff4757;">🗑️</button></div>`).join('');
}

function renderAdminChats() {
    const container = document.getElementById('adminChatsList');
    if (!container) return;
    container.innerHTML = chats.map(c => `<div class="user-card" style="display:flex; justify-content:space-between;"><div><strong>${c.avatar || '💬'} ${c.name}</strong><br><small>${c.owner}</small><br>👥 ${c.members?.length || 0}</div><button onclick="deleteChat('${c.id}')" style="background:#ff4757;">🗑️</button></div>`).join('');
}

function deleteChannel(id) { channels = channels.filter(c => c.id !== id); saveAll(); renderAdminChannels(); renderChannelsList(); showMessageModal("Успех", "Канал удалён"); }
function deleteGroup(id) { groups = groups.filter(g => g.id !== id); saveAll(); renderAdminGroups(); renderGroupsList(); showMessageModal("Успех", "Группа удалена"); }
function deleteChat(id) { chats = chats.filter(c => c.id !== id); saveAll(); renderAdminChats(); renderChatsList(); showMessageModal("Успех", "Чат удалён"); }

function makeAdmin(username) { const u = users.find(u => u.username === username); if (u && !u.isDev) { u.isAdmin = true; saveAll(); renderAdminUsers(); showMessageModal("Успех", `${username} теперь админ!`); } }
function removeAdmin(username) { const u = users.find(u => u.username === username); if (u && !u.isDev) { u.isAdmin = false; saveAll(); renderAdminUsers(); showMessageModal("Успех", `${username} больше не админ`); } }
function giveScam(username) { const u = users.find(u => u.username === username); if (u && isAdmin(currentUser) && !u.isDev && !u.isAdmin) { u.isScam = true; saveAll(); renderAdminUsers(); showMessageModal("Успех", `${username} получил метку СКАМ!`); } }
function removeScam(username) { const u = users.find(u => u.username === username); if (u && isAdmin(currentUser)) { u.isScam = false; saveAll(); renderAdminUsers(); showMessageModal("Успех", `Метка СКАМ снята с ${username}`); } }
function givePremium(username) { const u = users.find(u => u.username === username); if (u && isDev(currentUser) && !u.isPremium) { u.isPremium = true; saveAll(); renderAdminUsers(); showMessageModal("Успех", `${username} получил премиум!`); } else if (u?.isPremium) showMessageModal("Ошибка", "У пользователя уже есть премиум!"); }
function removePremium(username) { const u = users.find(u => u.username === username); if (u && isDev(currentUser)) { u.isPremium = false; u.premiumNick = null; saveAll(); renderAdminUsers(); showMessageModal("Успех", `Премиум снят с ${username}`); } }
function banUserTempPrompt(username) { const days = prompt("На сколько дней?", "7"); if (!days) return; const reason = prompt("Причина бана:"); if (banUserTemp(username, parseInt(days), reason)) { renderAdminUsers(); showMessageModal("Успех", `${username} забанен на ${days} дней!`); } }
function banUserPermaPrompt(username) { const reason = prompt("Причина бана:"); if (banUserPerma(username, reason)) { renderAdminUsers(); showMessageModal("Успех", `${username} забанен навсегда!`); } }
function addCoinsAdmin(username) { const amount = prompt("Сколько монет добавить?", "100"); if (amount && !isNaN(amount)) { addCoins(username, parseInt(amount)); renderAdminUsers(); showMessageModal("Успех", `Добавлено ${amount} 🪙`); } }

// ========== ЖАЛОБЫ ==========
function submitComplaint() {
    const targetUser = document.getElementById('complaintUserSelect').value;
    const reason = document.getElementById('complaintReason').value.trim();
    if (!targetUser) return showMessageModal("Ошибка", "Выберите пользователя");
    if (!reason) return showMessageModal("Ошибка", "Напишите причину");
    complaints.push({ id: generateId(), fromUser: currentUser.username, targetUser, reason, time: new Date().toLocaleString(), status: "pending" });
    saveAll();
    showMessageModal("Успех", "Жалоба отправлена!");
    document.getElementById('complaintModal').style.display = 'none';
    document.getElementById('complaintReason').value = '';
}

function updateComplaintsList() {
    const container = document.getElementById('complaintsList');
    if (!container) return;
    if (complaints.length === 0) { container.innerHTML = '<p>Нет жалоб</p>'; return; }
    container.innerHTML = complaints.map(c => `
        <div class="user-card">
            <div><strong>👤 ${c.targetUser}</strong> (жалоба от ${c.fromUser})</div>
            <div>📝 ${c.reason}</div>
            <div>📅 ${c.time}</div>
            <div style="display:flex; gap:8px; margin-top:8px;">
                <button onclick="resolveComplaint('${c.id}', 'scam')">🚫 Скам</button>
                <button onclick="resolveComplaint('${c.id}', 'ban')">⛔ Бан</button>
                <button onclick="resolveComplaint('${c.id}', 'ignore')">❌ Отклонить</button>
            </div>
        </div>
    `).join('');
}

function resolveComplaint(complaintId, action) {
    const complaint = complaints.find(c => c.id == complaintId);
    if (!complaint) return;
    const targetUser = users.find(u => u.username === complaint.targetUser);
    if (!targetUser) { complaints = complaints.filter(c => c.id != complaintId); saveAll(); updateComplaintsList(); return; }
    if (action === 'scam') { targetUser.isScam = true; saveAll(); showMessageModal("Успех", `${targetUser.username} получил метку СКАМ!`); }
    else if (action === 'ban') { banUserPerma(targetUser.username, complaint.reason); showMessageModal("Успех", `${targetUser.username} забанен!`); }
    else { showMessageModal("Информация", "Жалоба отклонена"); }
    complaints = complaints.filter(c => c.id != complaintId);
    saveAll();
    updateComplaintsList();
    renderAdminUsers();
}

// ========== ПОДАРКИ ==========
function buyGiftForSelf(id, name, price, emoji) {
    const coins = userCoins[currentUser.username] || 0;
    if (coins < price) return showMessageModal("Ошибка", `Нужно ${price} 🪙`);
    spendCoins(currentUser.username, price);
    if (!userGifts[currentUser.username]) userGifts[currentUser.username] = [];
    userGifts[currentUser.username].push({ id, name, emoji, boughtAt: Date.now() });
    saveAll();
    renderMyGifts();
    showMessageModal("Успех", `Вы купили ${name} для себя!`);
}

function renderMyGifts() {
    const container = document.getElementById('myGiftsList');
    if (!container) return;
    const giftsList = userGifts[currentUser?.username] || [];
    if (giftsList.length === 0) { container.innerHTML = '<p>У вас нет подарков</p>'; return; }
    container.innerHTML = `<div class="my-gifts-grid">` + giftsList.map(g => `<div class="my-gift-item" onclick="showMessageModal('Подарок', '${g.name}')"><div class="my-gift-emoji">${g.emoji}</div><div class="my-gift-name">${g.name}</div></div>`).join('') + `</div>`;
}

function renderGiftsShop() {
    const container = document.getElementById('giftsShop');
    if (!container) return;
    container.innerHTML = gifts.map(g => `
        <div class="gift-card" onclick="buyGiftForSelf(${g.id}, '${g.name}', ${g.price}, '${g.emoji}')">
            <div class="gift-emoji">${g.emoji}</div>
            <div class="gift-name">${g.name}</div>
            <div class="gift-price">${g.price} 🪙</div>
        </div>
    `).join('');
}

function renderNews() {
    const container = document.getElementById('newsList');
    if (container) container.innerHTML = news.map(item => `<div class="news-item"><div class="news-title">${item.title}</div><div class="news-date">${item.date}</div><div class="news-text">${item.text}</div></div>`).join('');
}

function renderChannelsList() {
    const container = document.getElementById('allChannelsList');
    if (!container) return;
    container.innerHTML = channels.map(ch => {
        const ownerTag = getUserTag(users.find(u => u.username === ch.owner));
        return `<div class="channel-card" onclick='openChannel(${JSON.stringify(ch).replace(/'/g, "\\'")})'>
            <div class="channel-header">
                <div class="channel-avatar-large">${ch.avatar || '📢'}</div>
                <div class="channel-info">
                    <div class="channel-name">${ch.name} <span class="${ownerTag.class}">${ownerTag.text}</span></div>
                    <div class="channel-meta">👑 ${ch.owner} • 👥 ${ch.subscribers?.length || 0} подписчиков</div>
                </div>
            </div>
            <div class="channel-stats">📢 Канал</div>
        </div>`;
    }).join('');
}

function renderGroupsList() {
    const container = document.getElementById('groupsList');
    if (!container) return;
    container.innerHTML = groups.map(g => {
        const ownerTag = getUserTag(users.find(u => u.username === g.owner));
        return `<div class="channel-card" onclick='openGroup(${JSON.stringify(g).replace(/'/g, "\\'")})'>
            <div class="channel-header">
                <div class="channel-avatar-large">${g.avatar || '👥'}</div>
                <div class="channel-info">
                    <div class="channel-name">${g.name} <span class="${ownerTag.class}">${ownerTag.text}</span></div>
                    <div class="channel-meta">👑 ${g.owner} • 👥 ${g.members?.length || 0} участников</div>
                </div>
            </div>
            <div class="channel-stats">👥 Группа</div>
        </div>`;
    }).join('');
}

function renderChatsList() {
    const container = document.getElementById('allChatsList');
    if (!container) return;
    container.innerHTML = chats.map(c => {
        const ownerTag = getUserTag(users.find(u => u.username === c.owner));
        return `<div class="channel-card" onclick='openChat(${JSON.stringify(c).replace(/'/g, "\\'")})'>
            <div class="channel-header">
                <div class="channel-avatar-large">${c.avatar || '💬'}</div>
                <div class="channel-info">
                    <div class="channel-name">${c.name} <span class="${ownerTag.class}">${ownerTag.text}</span></div>
                    <div class="channel-meta">👑 ${c.owner} • 👥 ${c.members?.length || 0} участников</div>
                </div>
            </div>
            <div class="channel-stats">💬 Чат</div>
        </div>`;
    }).join('');
}

function renderLeaderboard() {
    const container = document.getElementById('leaderboardList');
    if (!container) return;
    const sorted = Object.entries(userCoins).sort((a, b) => b[1] - a[1]).slice(0, 10);
    container.innerHTML = sorted.map(([username, coins], i) => {
        const user = users.find(u => u.username === username);
        const tag = getUserTag(user);
        return `<div class="user-card"><div style="display:flex; align-items:center; gap:12px;"><div style="font-size:1.2rem;">#${i+1}</div><div style="font-size:1.5rem;">${user?.avatar || '👤'}</div><div><strong>${user?.fullname || username}</strong> <span class="${tag.class}">${tag.text}</span></div><div style="margin-left:auto;">🪙 ${coins}</div></div></div>`;
    }).join('');
}

function renderDashboard() {
    const container = document.getElementById('dashboardStats');
    const channelsContainer = document.getElementById('dashboardChannels');
    const myChannels = channels.filter(c => c.owner === currentUser?.username);
    if (container) container.innerHTML = `
        <div class="dashboard-stats">
            <div class="stat-card"><div class="stat-value">${myChannels.length}</div><div class="stat-label">Каналов</div></div>
            <div class="stat-card"><div class="stat-value">${userCoins[currentUser?.username] || 0}</div><div class="stat-label">🪙 Монет</div></div>
        </div>
    `;
    if (channelsContainer) channelsContainer.innerHTML = `<h3>📢 Ваши каналы</h3>` + (myChannels.length ? myChannels.map(ch => `<div class="channel-card" onclick='openChannel(${JSON.stringify(ch).replace(/'/g, "\\'")})'>${ch.avatar} ${ch.name} - 👥 ${ch.subscribers?.length || 0} подписчиков</div>`).join('') : '<p>У вас нет каналов</p>');
}

function updateCoinsUI() {
    const container = document.getElementById('userCoinsDisplay');
    if (container) container.innerHTML = `<div class="user-coins-card"><div class="coins-value">🪙 ${userCoins[currentUser?.username] || 0}</div><div>Otlum Coin</div></div>`;
}

function renderOfficialMessages() {
    const container = document.getElementById('officialMessages');
    if (!container) return;
    container.innerHTML = officialMessages.map(msg => {
        const authorTag = getUserTag(users.find(u => u.username === msg.author));
        return `<div class="message"><div class="message-author">👑 ${msg.author} <span class="${authorTag.class}">${authorTag.text}</span> <span class="premium-verified">✔️</span></div><div class="message-text">${msg.text}</div><div class="message-time">${msg.time}</div></div>`;
    }).join('');
    const inputArea = document.getElementById('officialInputArea');
    if (currentUser && isDev(currentUser)) inputArea.style.display = 'block';
    else inputArea.style.display = 'none';
}

function sendOfficialMessage() {
    if (!currentUser || !isDev(currentUser)) return;
    const text = document.getElementById('officialMessageInput').value.trim();
    if (!text) return;
    officialMessages.push({ id: generateId(), author: currentUser.fullname || currentUser.username, text, time: new Date().toLocaleString(), isOfficial: true, reactions: {} });
    saveAll();
    renderOfficialMessages();
    document.getElementById('officialMessageInput').value = '';
}

function submitHelpQuestion() {
    const question = document.getElementById('helpQuestion').value.trim();
    if (!question) return showMessageModal("Ошибка", "Напишите вопрос");
    helpQuestions.push({ id: generateId(), fromUser: currentUser.username, question, time: new Date().toLocaleString() });
    saveAll();
    showMessageModal("Успех", "Вопрос отправлен!");
    document.getElementById('helpModal').style.display = 'none';
    document.getElementById('helpQuestion').value = '';
}

function updateUI() {
    if (!currentUser) return;
    document.getElementById('avatarEmoji').innerText = currentUser.avatar || "👤";
    document.getElementById('editFullname').value = currentUser.fullname || '';
    document.getElementById('editUsername').value = currentUser.username || '';
    const userTag = getUserTag(currentUser);
    document.getElementById('profileInfo').innerHTML = `<div class="settings-section"><h3>👤 ${getDisplayName(currentUser)} <span class="${userTag.class}">${userTag.text}</span></h3><p>@${currentUser.username}</p><p>🪙 ${userCoins[currentUser.username] || 0}</p>${currentUser.isDev ? '<p>👑 Разработчик</p>' : ''}${currentUser.isAdmin ? '<p>⚡️ Админ</p>' : ''}${currentUser.isPremium ? '<p>⭐️ Премиум</p>' : ''}</div>`;
    
    const accountLimitInfo = document.getElementById('accountLimitInfo');
    if (accountLimitInfo) accountLimitInfo.innerHTML = `📊 Аккаунтов: ${users.length} / ${getMaxAccounts()}<br>${!currentUser.isPremium ? '💎 Премиум даёт +2 слота' : '✨ У вас премиум!'}`;
    
    updateCoinsUI(); renderNews(); renderChannelsList(); renderGroupsList(); renderChatsList(); renderLeaderboard(); renderGiftsShop(); renderMyGifts(); renderDashboard(); updateBlacklistUI(); updateChatsList(); renderOfficialMessages();
    const adminBurger = document.getElementById('adminBurgerBtn');
    if (adminBurger) adminBurger.style.display = isAdmin(currentUser) ? 'block' : 'none';
}

function setupNavigation() {
    document.querySelectorAll('.nav-btn, .burger-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById(`${page}Page`).classList.add('active');
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            if (this.classList.contains('nav-btn')) this.classList.add('active');
            if (page === 'dashboard') renderDashboard();
            if (page === 'leaderboard') renderLeaderboard();
            if (page === 'shop') { updateCoinsUI(); renderGiftsShop(); }
            if (page === 'admin') { renderAdminUsers(); renderDevicesData(); updateBanLogs(); updateGeneralLogs(); renderAdminChannels(); renderAdminGroups(); renderAdminChats(); updateComplaintsList(); }
            if (page === 'pm') updateChatsList();
            if (page === 'official') renderOfficialMessages();
            if (page === 'favorites') { updateBlacklistUI(); loadUserNotes(); }
        });
    });
}

function loadUserNotes() {
    const notes = userNotes[currentUser?.username] || '';
    const textarea = document.getElementById('userNotes');
    if (textarea) textarea.value = notes;
}

function saveUserNotes() {
    const notes = document.getElementById('userNotes').value;
    userNotes[currentUser.username] = notes;
    saveAll();
    showMessageModal("Успех", "Заметки сохранены!");
}

function setupMenu() {
    const burger = document.getElementById('burger');
    const menu = document.getElementById('burgerMenu');
    burger.onclick = (e) => { e.stopPropagation(); menu.classList.toggle('show'); };
    document.addEventListener('click', () => menu.classList.remove('show'));
}

function setupModals() {
    document.getElementById('createChannelBtn').onclick = () => document.getElementById('createChannelModal').style.display = 'flex';
    document.getElementById('createGroupBtn').onclick = () => document.getElementById('createGroupModal').style.display = 'flex';
    document.getElementById('createChatBtn').onclick = () => document.getElementById('createChatModal').style.display = 'flex';
    document.getElementById('saveProfileBtn').onclick = () => { currentUser.fullname = document.getElementById('editFullname').value; currentUser.username = document.getElementById('editUsername').value; saveAll(); updateUI(); showMessageModal("Успех", "Профиль обновлён!"); };
    document.getElementById('logoutBtn').onclick = () => { if(confirm("Выйти?")) { currentUser = null; showAuthModal(); updateUI(); } };
    document.getElementById('createNewAccountBtn').onclick = () => { currentUser = null; showAuthModal(); updateUI(); };
    document.getElementById('shareProfileBtn').onclick = () => { navigator.clipboard.writeText(`${window.location.origin}?profile=${currentUser.username}`); showMessageModal("Успех", "Ссылка скопирована!"); };
    document.getElementById('shareQrBtn').onclick = () => { const modal = document.getElementById('qrModal'); document.getElementById('qrcode').innerHTML = `<img src="${generateQRCode(`${window.location.origin}?profile=${currentUser.username}`)}">`; modal.style.display = 'flex'; document.getElementById('closeQrModal').onclick = () => modal.style.display = 'none'; };
    document.getElementById('openHelpModal').onclick = () => document.getElementById('helpModal').style.display = 'flex';
    document.getElementById('submitHelpQuestion').onclick = submitHelpQuestion;
    document.getElementById('closeHelpModal').onclick = () => document.getElementById('helpModal').style.display = 'none';
    document.getElementById('openFeaturesBtn').onclick = () => { document.querySelectorAll('.page').forEach(p => p.classList.remove('active')); document.getElementById('officialPage').classList.add('active'); renderOfficialMessages(); };
    document.getElementById('saveNotesBtn').onclick = saveUserNotes;
    document.getElementById('sendOfficialMessage')?.addEventListener('click', sendOfficialMessage);
    document.getElementById('addNewsBtn')?.addEventListener('click', () => { const title = document.getElementById('newsTitle').value; const text = document.getElementById('newsText').value; if(title && text && isAdmin(currentUser)) { news.unshift({ id: Date.now(), title, text, date: new Date().toLocaleDateString() }); saveAll(); renderNews(); document.getElementById('newsTitle').value = ''; document.getElementById('newsText').value = ''; showMessageModal("Успех", "Новость добавлена!"); } });
    document.getElementById('exportDevicesData')?.addEventListener('click', () => { const dataStr = JSON.stringify(deviceData, null, 2); const blob = new Blob([dataStr], {type: 'application/json'}); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'devices_data.json'; a.click(); URL.revokeObjectURL(url); });
    document.getElementById('clearBanLogs')?.addEventListener('click', () => { banLogs = []; saveAll(); updateBanLogs(); showMessageModal("Успех", "Логи банов очищены"); });
    document.getElementById('clearGeneralLogs')?.addEventListener('click', () => { generalLogs = []; saveAll(); updateGeneralLogs(); showMessageModal("Успех", "Общие логи очищены"); });
    document.getElementById('confirmCreateChannel').onclick = createChannel;
    document.getElementById('confirmCreateGroup').onclick = createGroup;
    document.getElementById('confirmCreateChat').onclick = createChat;
    document.getElementById('cancelCreateModal').onclick = () => document.getElementById('createChannelModal').style.display = 'none';
    document.getElementById('cancelCreateChatModal').onclick = () => document.getElementById('createChatModal').style.display = 'none';
    document.getElementById('cancelCreateGroupModal').onclick = () => document.getElementById('createGroupModal').style.display = 'none';
    document.getElementById('closeChannelModal').onclick = () => document.getElementById('channelModal').style.display = 'none';
    document.getElementById('showReactionBtn')?.addEventListener('click', () => { const picker = document.getElementById('reactionPicker'); picker.style.display = picker.style.display === 'none' ? 'flex' : 'none'; });
    document.querySelectorAll('.reaction-opt').forEach(btn => {
        btn.onclick = () => {
            if (currentOpenItem && currentOpenItemType) {
                const emoji = btn.getAttribute('data-reaction');
                const lastMsg = currentOpenItem.messages?.[currentOpenItem.messages.length - 1];
                if (lastMsg) addReaction(currentOpenItem.id, currentOpenItemType, lastMsg.id, emoji);
            }
            document.getElementById('reactionPicker').style.display = 'none';
        };
    });
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.onclick = () => { currentTheme = btn.getAttribute('data-theme'); document.body.classList.remove('theme-dark', 'theme-light', 'theme-neon'); document.body.classList.add(`theme-${currentTheme}`); localStorage.setItem('theme', currentTheme); };
    });
    document.querySelectorAll('.avatar-btn').forEach(btn => {
        btn.onclick = () => { currentUser.avatar = btn.getAttribute('data-avatar'); saveAll(); updateUI(); };
    });
    document.getElementById('uploadAvatarBtn')?.addEventListener('click', () => {
        const input = document.getElementById('avatarUpload');
        input.onchange = (e) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (event) => { currentUser.avatarData = event.target.result; currentUser.avatar = "📷"; saveAll(); updateUI(); showMessageModal("Успех", "Аватар загружен!"); };
            reader.readAsDataURL(file);
        };
        input.click();
    });
    document.getElementById('applyPremiumNick')?.addEventListener('click', () => {
        if (!currentUser.isPremium) return showMessageModal("Ошибка", "Нужен премиум!");
        const nick = document.getElementById('premiumNickname').value.trim();
        if (nick) { currentUser.premiumNick = nick; saveAll(); updateUI(); showMessageModal("Успех", "Ник обновлён!"); }
    });
    const premiumShop = document.getElementById('premiumShop');
    if (premiumShop) premiumShop.innerHTML = `<button onclick="buyPremium()">⭐️ Купить премиум (500 🪙)</button>`;
    document.getElementById('adminSearch')?.addEventListener('input', renderAdminUsers);
    document.getElementById('submitComplaint')?.addEventListener('click', submitComplaint);
    document.getElementById('cancelComplaint')?.addEventListener('click', () => document.getElementById('complaintModal').style.display = 'none');
    document.getElementById('openComplaintBtn')?.addEventListener('click', () => {
        const select = document.getElementById('complaintUserSelect');
        select.innerHTML = '<option value="">Выберите пользователя</option>';
        users.forEach(u => { if (u.username !== currentUser.username && !u.isDev) select.innerHTML += `<option value="${u.username}">${u.fullname || u.username}</option>`; });
        document.getElementById('complaintModal').style.display = 'flex';
    });
}

function buyPremium() {
    if (currentUser.isPremium) return showMessageModal("Ошибка", "У вас уже есть премиум!");
    const coins = userCoins[currentUser.username] || 0;
    if (coins >= 500) {
        spendCoins(currentUser.username, 500);
        currentUser.isPremium = true;
        saveAll();
        updateUI();
        showMessageModal("Успех", "Премиум активирован!");
    } else showMessageModal("Ошибка", `Нужно 500 🪙`);
}

function generateQRCode(text) {
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(text)}`;
}

function saveSession() {
    if (currentUser) localStorage.setItem('sessionUser', JSON.stringify(currentUser));
}

function loadSession() {
    const savedUser = localStorage.getItem('sessionUser');
    if (savedUser) {
        const user = JSON.parse(savedUser);
        const existingUser = users.find(u => u.username === user.username && u.password === user.password);
        if (existingUser && !existingUser.isBanned) {
            currentUser = existingUser;
            updateUI();
            return true;
        }
    }
    return false;
}

document.body.classList.add(`theme-${currentTheme}`);
setupNavigation();
setupMenu();
setupModals();
setupProfileSearch();
if (!loadSession()) showAuthModal();
setInterval(() => { if (currentUser) saveSession(); }, 30000);