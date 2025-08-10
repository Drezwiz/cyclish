module.exports = {
    apps: [
        {
            name: 'ssr',
            script: 'node_modules/@inertiajs/server/server.js',
            instances: 'max',
            exec_mode: 'cluster',
            env: {
                PORT: 13714,
                NODE_ENV: 'production',
            },
        },
    ],
};
