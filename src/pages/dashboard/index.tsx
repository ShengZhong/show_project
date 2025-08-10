import React from 'react';
import { Row, Col, Card, Statistic, Table, Progress } from 'antd';
import { UserOutlined, ShoppingCartOutlined, DollarOutlined, FileTextOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface RecentActivity {
  key: string;
  time: string;
  user: string;
  action: string;
  status: string;
}

const Dashboard: React.FC = () => {
  const recentActivities: RecentActivity[] = [
    {
      key: '1',
      time: '2024-01-15 14:30',
      user: '胡桉翔',
      action: '新增账号',
      status: '成功'
    },
    {
      key: '2',
      time: '2024-01-15 13:45',
      user: 'Tuấn',
      action: '账号认领',
      status: '成功'
    },
    {
      key: '3',
      time: '2024-01-15 12:20',
      user: 'AYMANE AKIL',
      action: '信息更新',
      status: '成功'
    }
  ];

  const columns: ColumnsType<RecentActivity> = [
    {
      title: '时间',
      dataIndex: 'time',
      key: 'time',
      width: 180,
    },
    {
      title: '用户',
      dataIndex: 'user',
      key: 'user',
      width: 120,
    },
    {
      title: '操作',
      dataIndex: 'action',
      key: 'action',
      width: 120,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => (
        <span style={{ color: status === '成功' ? '#52c41a' : '#ff4d4f' }}>
          {status}
        </span>
      ),
    },
  ];

  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col span={6}>
          <Card>
            <Statistic
              title="总用户数"
              value={1128}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="今日新增"
              value={23}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="待处理"
              value={15}
              prefix={<FileTextOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="本月活跃"
              value={89}
              prefix={<ShoppingCartOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: '16px' }}>
        <Col span={12}>
          <Card title="用户来源分布" style={{ height: 300 }}>
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <Progress
                type="circle"
                percent={65}
                format={(percent) => `${percent}%`}
                strokeColor="#1890ff"
              />
              <div style={{ marginTop: '16px' }}>
                <p>自助注册: 65%</p>
                <p>内部开通: 35%</p>
              </div>
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="财务状态分布" style={{ height: 300 }}>
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <Progress
                type="circle"
                percent={78}
                format={(percent) => `${percent}%`}
                strokeColor="#52c41a"
              />
              <div style={{ marginTop: '16px' }}>
                <p>钱包: 78%</p>
                <p>未知: 22%</p>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <Row style={{ marginTop: '16px' }}>
        <Col span={24}>
          <Card title="最近活动">
            <Table
              columns={columns}
              dataSource={recentActivities}
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
