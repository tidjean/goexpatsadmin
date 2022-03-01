const path = require('path');
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
    entry: './src/index.js',
    mode: 'development',
    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'dist'),
    },
    module: {
        rules: [{
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'],
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource',
            },
            {
                test: /\.js$/,
                exclude: /node_modules/,
                loader: "babel-loader"
            },
            {
                test: /\.html$/,
                exclude: /\.lazy\.html$/,
                use: [{
                    loader: 'html-loader',
                    options: {
                        minimize: true,
                    },
                }, ],
            }
        ],
    },
    watch: true,
    watchOptions: {
        //Files or folders that are not monitored
        ignored: /node_modules/,
        //After listening to the change, it will wait for 300ms to execute the action, so as to prevent the file from being updated too fast, resulting in too high recompilation frequency  
        aggregateTimeout: 300,
        //To judge whether the file has changed or not is realized by constantly asking the system whether the specified file has changed or not
        poll: 1000
    },
    plugins: [
        new CopyPlugin({
            patterns: [
                { from: "src/pages/**/*.html", to: "pages/[name][ext]" },
                { from: "src/templates/**/*.html", to: "templates/[name][ext]" },
                { from: "src/pages/index.html", to: "index.html" },
            ]
        }),
    ]
};