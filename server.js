const express = require('express');
const cors = require('cors');
const { ExpressPeerServer } = require('peer');
const os = require('os');
const path = require('path');

const getLocalIPs = () => {
    const interfaces = os.networkInterfaces();
    const addresses = [];

    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name] || []) {
            if (iface.family === 'IPv4') {
                addresses.push({
                    name,
                    address: iface.address,
                    internal: iface.internal
                });
            }
        }
    }

    return addresses;
};

const PORT = Number(process.env.PORT) || 3001;
const app = express();

app.use(cors({
    origin: ['http://localhost:3000', `http://localhost:${PORT}`],
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 200
}));

app.use(express.static(path.join(__dirname, 'build')));

const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Signaling server: http://localhost:${PORT}`);
    console.log('PeerJS endpoint: /peerjs/myapp');

    const networkAddresses = getLocalIPs().filter(ip => !ip.internal);
    if (networkAddresses.length) {
        console.log('\nLAN addresses:');
        networkAddresses.forEach(ip => console.log(`${ip.name}: http://${ip.address}:${PORT}`));
    }
});

const peerServer = ExpressPeerServer(server, {
    path: '/myapp',
    allow_discovery: true,
    debug: false,
    proxied: false,
    pingInterval: 5000,
    ssl: false,
    port: PORT
});

app.use('/peerjs', peerServer);

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', service: 'p2p-signaling-server' });
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

const shutdown = (signal) => {
    console.log(`${signal}: shutting down server...`);
    server.close(() => {
        console.log('Server shut down.');
        process.exit(0);
    });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

server.on('error', (error) => {
    console.error('Server error:', error);
});

peerServer.on('connection', (client) => {
    console.log('Peer connected:', client.getId());
});

peerServer.on('disconnect', (client) => {
    console.log('Peer disconnected:', client.getId());
});
