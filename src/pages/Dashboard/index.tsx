import { Card, Col, Row, Statistic } from 'antd'
import { PageContainer, StatisticCard } from '@ant-design/pro-components'
import { ArrowUpOutlined, UserOutlined, ShoppingOutlined } from '@ant-design/icons'

export default function Dashboard() {
  return (
    <PageContainer>
      <div className="tw-mb-6">
        <h2 className="tw-text-2xl tw-font-bold tw-text-gray-800">ภาพรวมระบบ</h2>
        <p className="tw-text-gray-500">ข้อมูล ณ วันที่ {new Date().toLocaleDateString('th-TH')}</p>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="จำนวนผู้ใช้"
              value={1234}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#3f8600' }}
              suffix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="คำสั่งซื้อ"
              value={89}
              prefix={<ShoppingOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
      </Row>
    </PageContainer>
  )
}