require('dotenv').config();
const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const sanitizeHtml = require('sanitize-html');
const multer = require('multer');
const db = require('./db');

const app = express();

// Multer Storage Ayarları (Resim Yükleme)
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, path.join(__dirname, 'public/uploads')),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'))
});
const upload = multer({ storage });

// Ayarlar
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json()); // JSON body parse için

// Sisteme gömülü güvenli kimlikler
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || '12345';
const SESSION_SECRET = process.env.SESSION_SECRET || 'gizlisifre';

// Oturum
app.use(session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: true
}));

function requireAuth(req, res, next) {
    if (req.session.loggedIn) next(); else res.redirect('/login');
}

function cleanHTML(dirtyText) {
    return sanitizeHtml(dirtyText, {
        // İzin verilen TinyMCE özellikleri ve temel HTML
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'h1', 'h2', 'span', 'strong', 'i', 'p', 'ul', 'li', 'ol', 'iframe']),
        allowedAttributes: {
            ...sanitizeHtml.defaults.allowedAttributes,
            '*': ['style', 'class'], // Stil geçişlerine izin veriyoruz çünkü rich editor kullanacak
            'iframe': ['src', 'width', 'height', 'frameborder', 'allow', 'allowfullscreen']
        }
    });
}

// ----------------- ZİYARETÇİ ROTALARI -----------------

app.get('/', (req, res) => {
    const data = db.getData();
    const settings = data.settings || { aboutText: "", email: "", linkedin: "#", instagram: "#", twitter: "#", youtube: "#" };
    res.render('index', { 
        projects: data.projects,
        blogs: data.blogs,
        settings: settings
    });
});

app.post('/api/contact', (req, res) => {
    const data = db.getData();
    if (!data.messages) data.messages = [];
    
    data.messages.push({
        id: Date.now(),
        name: sanitizeHtml(req.body.name, {allowedTags: []}),
        email: sanitizeHtml(req.body.email, {allowedTags: []}),
        message: sanitizeHtml(req.body.message, {allowedTags: []}),
        date: new Date().toLocaleString('tr-TR')
    });
    
    db.saveData(data);
    res.redirect('/?success=true#contact');
});

// ----------------- ADMIN GİRİŞ ÇIKIŞ -----------------

app.get('/login', (req, res) => res.render('login', { error: null }));
app.post('/login', (req, res) => {
    if (req.body.username === ADMIN_USER && req.body.password === ADMIN_PASS) {
        req.session.loggedIn = true;
        res.redirect('/admin');
    } else {
        res.render('login', { error: 'Hatalı kullanıcı adı veya şifre!' });
    }
});
app.get('/logout', (req, res) => { req.session.destroy(); res.redirect('/'); });

// ----------------- ADMIN PANELİ -----------------

app.get('/admin', requireAuth, (req, res) => {
    const data = db.getData();
    const settings = data.settings || { aboutText: "", email: "", linkedin: "#", instagram: "#", twitter: "#", youtube: "#" };
    const messages = data.messages || [];
    res.render('admin', { 
        projects: data.projects,
        blogs: data.blogs,
        messages: messages.reverse(),
        settings: settings
    });
});

/* --- AYARLAR --- */
app.post('/admin/update-settings', requireAuth, upload.fields([{ name: 'heroImage', maxCount: 1 }, { name: 'aboutImage', maxCount: 1 }]), (req, res) => {
    const data = db.getData();
    const currentSettings = data.settings || {};
    
    let newHeroImage = currentSettings.heroImage || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80";
    let newAboutImage = currentSettings.aboutImage || "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=600&q=80";

    if (req.files && req.files.heroImage) {
        newHeroImage = `/uploads/${req.files.heroImage[0].filename}`;
    }
    if (req.files && req.files.aboutImage) {
        newAboutImage = `/uploads/${req.files.aboutImage[0].filename}`;
    }

    data.settings = {
        aboutText: req.body.aboutText,
        email: req.body.email,
        linkedin: req.body.linkedin,
        instagram: req.body.instagram,
        twitter: req.body.twitter,
        youtube: req.body.youtube,
        heroImage: newHeroImage,
        aboutImage: newAboutImage
    };
    db.saveData(data);
    res.redirect('/admin');
});

/* --- MESAJLAR --- */
app.post('/admin/delete-message', requireAuth, (req, res) => {
    const data = db.getData();
    data.messages = data.messages.filter(m => m.id !== parseInt(req.body.id));
    db.saveData(data);
    res.redirect('/admin');
});

/* --- PROJELER --- */
app.post('/admin/add-project', requireAuth, upload.single('image'), (req, res) => {
    const data = db.getData();
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400';
    data.projects.unshift({
        id: Date.now(),
        title: req.body.title,
        summary: req.body.summary,
        details: cleanHTML(req.body.details),
        image_url: imageUrl,
        badge: req.body.badge
    });
    db.saveData(data);
    res.redirect('/admin');
});

app.get('/admin/edit-project/:id', requireAuth, (req, res) => {
    const data = db.getData();
    const project = data.projects.find(p => p.id === parseInt(req.params.id));
    if (!project) return res.redirect('/admin');
    res.render('edit-project', { project });
});

app.post('/admin/update-project', requireAuth, upload.single('image'), (req, res) => {
    const data = db.getData();
    const index = data.projects.findIndex(p => p.id === parseInt(req.body.id));
    
    if (index !== -1) {
        let newImageUrl = data.projects[index].image_url;
        if (req.file) newImageUrl = `/uploads/${req.file.filename}`; // Sadece yeni resim yüklenmişse değiştir

        data.projects[index] = {
            id: parseInt(req.body.id),
            title: req.body.title,
            summary: req.body.summary,
            details: cleanHTML(req.body.details),
            image_url: newImageUrl,
            badge: req.body.badge
        };
        db.saveData(data);
    }
    res.redirect('/admin');
});

app.post('/admin/delete-project', requireAuth, (req, res) => {
    const data = db.getData();
    data.projects = data.projects.filter(p => p.id !== parseInt(req.body.id));
    db.saveData(data);
    res.redirect('/admin');
});

/* --- BLOG MAKALELERİ --- */
app.post('/admin/add-blog', requireAuth, (req, res) => {
    const data = db.getData();
    data.blogs.unshift({
        id: Date.now(),
        title: req.body.title,
        date: req.body.date,
        summary: req.body.summary,
        details: cleanHTML(req.body.details)
    });
    db.saveData(data);
    res.redirect('/admin');
});

app.get('/admin/edit-blog/:id', requireAuth, (req, res) => {
    const data = db.getData();
    const blog = data.blogs.find(b => b.id === parseInt(req.params.id));
    if (!blog) return res.redirect('/admin');
    res.render('edit-blog', { blog });
});

app.post('/admin/update-blog', requireAuth, (req, res) => {
    const data = db.getData();
    const index = data.blogs.findIndex(b => b.id === parseInt(req.body.id));
    if (index !== -1) {
        data.blogs[index] = {
            id: parseInt(req.body.id),
            title: req.body.title,
            date: req.body.date,
            summary: req.body.summary,
            details: cleanHTML(req.body.details)
        };
        db.saveData(data);
    }
    res.redirect('/admin');
});

app.post('/admin/delete-blog', requireAuth, (req, res) => {
    const data = db.getData();
    data.blogs = data.blogs.filter(b => b.id !== parseInt(req.body.id));
    db.saveData(data);
    res.redirect('/admin');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`[V2] Sunucu aktif: http://localhost:${PORT}`));
