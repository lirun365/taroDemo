/*
 * @Author: 李润 935562563@qq.com
 * @Date: 2025-12-04 17:39:46
 * @LastEditors: 李润 935562563@qq.com
 * @LastEditTime: 2025-12-05 09:53:13
 * @FilePath: \taro-demo2\src\app.config.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export default defineAppConfig({
  pages: [
    "pages/index/index",
    "pages/order-list/index",
    "pages/order-detail/index",
  ],
  window: {
    backgroundTextStyle: "light",
    navigationBarBackgroundColor: "#fff",
    navigationBarTitleText: "WeChat",
    navigationBarTextStyle: "black",
  },
});
