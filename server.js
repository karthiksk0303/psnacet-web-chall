const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
const PORT = 3000;

app.use(cookieParser());

app.get('/', (req, res) => {
    if (!req.cookies.user_role) {
        res.cookie('user_role', 'Z3Vlc3Q='); 
    }

    const role = req.cookies.user_role;
    let decodedRole = '';
    try {
        decodedRole = Buffer.from(role || '', 'base64').toString('utf-8');
    } catch (e) {
        decodedRole = 'invalid';
    }

    if (decodedRole === 'admin') {
        res.send('<h1>Welcome Admin!</h1><p>Here is your flag: <b style="color:green;">PSNACET{W3b_1s_345Y_Bu66y_Ju5T_T5y}</b></p>');
    } else {
        res.send(`
            <body style="background: #1a1a1a; color: #00ff00; font-family: monospace; text-align: center; padding: 50px;">
                <h1>[ PSNACET SECURE PORTAL ]</h1>
                <hr style="border: 1px solid #333;">
                <p>Current Session Identity: <span style="color: white;">${decodedRole || 'guest'}</span></p>
                <p style="color: red;">[!] ERROR: Unauthorized Access. Only 'admin' users can view the secret key.</p>
            </body>
        `);
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log('🚀 PSNACET CHALLENGE UPDATED & LIVE!');
    console.log('Connect at: http://localhost:3000');
});
