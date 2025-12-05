import { Component } from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

interface OrderDetail {
  id: string
  orderNo: string
  status: string
  amount: number
  createTime: string
  payTime?: string
  shipTime?: string
  completeTime?: string
  address: string
  receiver: string
  phone: string
  items: Array<{
    name: string
    price: number
    quantity: number
  }>
}

export default class OrderDetail extends Component {
  state = {
    orderDetail: null as OrderDetail | null
  }

  componentDidMount () {
    const router = Taro.getCurrentInstance().router
    const { id, orderNo } = router?.params || {}

    // 模拟获取订单详情数据
    const mockOrderDetail: OrderDetail = {
      id: id || '1',
      orderNo: orderNo || 'ORD20231205001',
      status: '待付款',
      amount: 299.00,
      createTime: '2023-12-05 10:30:00',
      address: '北京市朝阳区某某街道123号',
      receiver: '张三',
      phone: '13800138000',
      items: [
        {
          name: '商品A',
          price: 99.00,
          quantity: 1
        },
        {
          name: '商品B',
          price: 200.00,
          quantity: 1
        }
      ]
    }

    this.setState({
      orderDetail: mockOrderDetail
    })
  }

  render () {
    const { orderDetail } = this.state

    if (!orderDetail) {
      return (
        <View className='order-detail'>
          <Text>加载中...</Text>
        </View>
      )
    }

    return (
      <View className='order-detail'>
        <View className='order-detail-header'>
          <View className='status-section'>
            <Text className={`order-status status-${orderDetail.status}`}>
              {orderDetail.status}
            </Text>
            <Text className='order-no'>订单号：{orderDetail.orderNo}</Text>
          </View>
        </View>

        <View className='order-detail-content'>
          <View className='section'>
            <Text className='section-title'>收货信息</Text>
            <View className='section-content'>
              <Text className='info-item'>收货人：{orderDetail.receiver}</Text>
              <Text className='info-item'>联系电话：{orderDetail.phone}</Text>
              <Text className='info-item'>收货地址：{orderDetail.address}</Text>
            </View>
          </View>

          <View className='section'>
            <Text className='section-title'>商品信息</Text>
            <View className='section-content'>
              {orderDetail.items.map((item, index) => (
                <View key={index} className='item-row'>
                  <Text className='item-name'>{item.name}</Text>
                  <View className='item-info'>
                    <Text className='item-quantity'>x{item.quantity}</Text>
                    <Text className='item-price'>¥{item.price.toFixed(2)}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View className='section'>
            <Text className='section-title'>订单信息</Text>
            <View className='section-content'>
              <View className='info-row'>
                <Text className='info-label'>创建时间：</Text>
                <Text className='info-value'>{orderDetail.createTime}</Text>
              </View>
              {orderDetail.payTime && (
                <View className='info-row'>
                  <Text className='info-label'>支付时间：</Text>
                  <Text className='info-value'>{orderDetail.payTime}</Text>
                </View>
              )}
              {orderDetail.shipTime && (
                <View className='info-row'>
                  <Text className='info-label'>发货时间：</Text>
                  <Text className='info-value'>{orderDetail.shipTime}</Text>
                </View>
              )}
              {orderDetail.completeTime && (
                <View className='info-row'>
                  <Text className='info-label'>完成时间：</Text>
                  <Text className='info-value'>{orderDetail.completeTime}</Text>
                </View>
              )}
            </View>
          </View>

          <View className='order-total'>
            <Text className='total-label'>订单总额：</Text>
            <Text className='total-amount'>¥{orderDetail.amount.toFixed(2)}</Text>
          </View>
        </View>
      </View>
    )
  }
}

