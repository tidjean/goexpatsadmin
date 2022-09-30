const path = require('path')
const CopyPlugin = require("copy-webpack-plugin")
const webpack = require('webpack')
const HtmlWebpackPlugin = require('html-webpack-plugin');

const config = require('./src/js/conf.js')
const ASSET_PATH = config.rootPath;

module.exports = {
    entry: './src/index.js',
    mode: 'development',
    devServer: {
        static: './dist',
    },
    output: {
        filename: 'bundle.js',
        path: path.resolve(__dirname, 'dist'),
        clean: true,
        publicPath: ASSET_PATH,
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
            },],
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
        new HtmlWebpackPlugin({
            template: 'src/pages/index.ejs',
            rootPath: ASSET_PATH,
            templateParameters: config,
        }),
        new CopyPlugin({
            patterns: [
                { from: "src/pages/**/*.html", to: "pages/[name][ext]" },
                { from: "src/templates/**/*.html", to: "templates/[name][ext]" },
                // { from: "src/pages/index.html", to: "index.html" },
            ]
        }),
        new webpack.ProvidePlugin({
            jQuery: 'jquery',
            $: 'jquery',
            jquery: 'jquery'
        })
    ]
};