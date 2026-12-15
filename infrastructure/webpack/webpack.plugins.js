const { CleanWebpackPlugin } = require("clean-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssoWebpackPlugin = require("csso-webpack-plugin").default;
const BrowserSyncPlugin = require("browser-sync-webpack-plugin");

// Static files (robots.txt, llms.txt, sitemaps) are copied by Eleventy, see .eleventy.js.
function getPlugins(sites, isDevelopment) {
	var plugins = [
		new MiniCssExtractPlugin({
			filename: "[name].css", // in case of contenthash: use this: isDevelopment ? '[name].css' : '[name].[contenthash:8].css'
		}),
	];

	if (isDevelopment) {
		plugins.push(
			new BrowserSyncPlugin({
				host: "localhost",
				port: 8080,
				server: {
					baseDir: ["dist/html"],
				},
				ghostMode: false,
				notify: false,
				watch: true,
				open: true,
			})
		);
	} else {
		plugins.push(
			new CleanWebpackPlugin(),
			new CssoWebpackPlugin({
				comments: false,
				restructure: false,
			})
		);
	}

	return plugins;
}

module.exports = getPlugins;
