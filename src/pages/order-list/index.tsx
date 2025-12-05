import { Component } from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

interface OrderItem {
  id: string
  orderNo: string
  status: string
  amount: number
  createTime: string
}

export default class OrderList extends Component {
  state = {
    orderList: [
      {
        id: '1',
        orderNo: 'ORD20231205001',
        status: '待付款',
        amount: 299.00,
        createTime: '2023-12-05 10:30:00'
      },
      {
        id: '2',
        orderNo: 'ORD20231205002',
        status: '已发货',
        amount: 599.00,
        createTime: '2023-12-04 15:20:00'
      },
      {
        id: '3',
        orderNo: 'ORD20231205003',
        status: '已完成',
        amount: 199.00,
        createTime: '2023-12-03 09:15:00'
      },
      {
        id: '4',
        orderNo: 'ORD20231205004',
        status: '待发货',
        amount: 899.00,
        createTime: '2023-12-02 14:45:00'
      }
    ] as OrderItem[]
  }

  handleOrderClick = (order: OrderItem) => {
    Taro.navigateTo({
      url: `/pages/order-detail/index?id=${order.id}&orderNo=${order.orderNo}`
    })
  }

  render () {
    const { orderList } = this.state

    return (
      <View className='order-list'>
        <View className='order-list-header'>
          <Text className='header-title'>我的订单</Text>
        </View>
        <View className='order-list-content'>
          {orderList.map((order) => (
            <View 
              key={order.id} 
              className='order-item'
              onTap={() => this.handleOrderClick(order)}
            >
              <View className='order-item-header'>
                <Text className='order-no'>订单号：{order.orderNo}</Text>
                <Text className={`order-status status-${order.status}`}>
                  {order.status}
                </Text>
              </View>
              <View className='order-item-body'>
                <Text className='order-amount'>¥{order.amount.toFixed(2)}</Text>
                <Text className='order-time'>{order.createTime}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    )
  }
}

