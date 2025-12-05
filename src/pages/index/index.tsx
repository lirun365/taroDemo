/*
 * @Author: 李润 935562563@qq.com
 * @Date: 2025-12-04 17:39:46
 * @LastEditors: 李润 935562563@qq.com
 * @LastEditTime: 2025-12-05 11:05:53
 * @FilePath: \taro-demo2\src\pages\index\index.tsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { Component, PropsWithChildren } from "react";
import { View, Text, Button } from "@tarojs/components";
import Taro from "@tarojs/taro";

import "./index.scss";

export default class Index extends Component<PropsWithChildren> {
  componentDidMount() {}

  componentWillUnmount() {}

  componentDidShow() {}

  componentDidHide() {}

  handleNavigateToOrderList = () => {
    Taro.navigateTo({
      url: "/pages/order-list/index",
    });
  };

  render() {
    return (
      <View className="index">
        <View className="index-header">
          <Text className="welcome-text">欢迎使用 Taro Demo</Text>
        </View>
        <View className="index-content">
          <Button
            className="nav-button"
            onClick={this.handleNavigateToOrderList}
          >
            查看订单列表
          </Button>
        </View>
      </View>
    );
  }
}
