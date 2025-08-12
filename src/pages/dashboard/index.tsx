import React from 'react';
import {
  Card,
  Row,
  Col,
  Statistic,
  Progress,
  List,
  Avatar,
  Tag,
  Space,
  Divider,
  Typography
} from 'antd';
import {
  UserOutlined,
  CreditCardOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  RiseOutlined,
  DollarOutlined
} from '@ant-design/icons';

const { Title } = Typography;

const Dashboard: React.FC = () => {
  // 模拟数据
  const recentActivities = [
    {
      id: 1,
      title: 'Facebook开户申请已提交',
      description: '申请ID: FB20250115001',
      time: '2分钟前',
      status: 'pending',
      platform: 'Facebook'
    },
    {
      id: 2,
      title: 'Google账户审核通过',
      description: '账户ID: GG20250115002',
      time: '1小时前',
      status: 'approved',
      platform: 'Google'
    },
    {
      id: 3,
      title: 'TikTok开户申请被拒绝',
      description: '申请ID: TT20250115003',
      time: '3小时前',
      status: 'rejected',
      platform: 'TikTok'
    },
    {
      id: 4,
      title: 'Microsoft账户额度调整',
      description: '新额度: $50,000',
      time: '5小时前',
      status: 'updated',
      platform: 'Microsoft'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'processing';
      case 'approved': return 'success';
      case 'rejected': return 'error';
      case 'updated': return 'default';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return '待处理';
      case 'approved': return '已通过';
      case 'rejected': return '已拒绝';
      case 'updated': return '已更新';
      default: return '未知';
    }
  };

  const getPlatformIcon = (platform: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      'Facebook': <div style={{ fontSize: '20px', color: '#1877f2' }}>📘</div>,
      'Google': <div style={{ fontSize: '20px', color: '#ea4335' }}>🔍</div>,
      'TikTok': <div style={{ fontSize: '20px', color: '#000000' }}>🎵</div>,
      'Microsoft': <div style={{ fontSize: '20px', color: '#00a4ef' }}>🪟</div>,
      'Snapchat': <div style={{ fontSize: '20px', color: '#fffc00' }}>👻</div>
    };
    return iconMap[platform] || <div>📱</div>;
  };

  return (
    <div style={{ padding: '24px' }}>
      {/* 页面标题 */}
      <div style={{ marginBottom: '24px' }}>
        <h2>业务概览</h2>
        <p style={{ color: '#666' }}>欢迎使用VisionLine管理平台，这里是您的业务数据概览</p>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <Statistic
              title="总开户数"
              value={1234}
              prefix={<UserOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
            <Progress 
              percent={75} 
              showInfo={false} 
              strokeColor="#1890ff"
              style={{ marginTop: '8px' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <Statistic
              title="待审核"
              value={23}
              prefix={<ClockCircleOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
            <Progress 
              percent={23} 
              showInfo={false} 
              strokeColor="#faad14"
              style={{ marginTop: '8px' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <Statistic
              title="已通过"
              value={1156}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
            <Progress 
              percent={94} 
              showInfo={false} 
              strokeColor="#52c41a"
              style={{ marginTop: '8px' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <Statistic
              title="总额度"
              value={12.5}
              prefix={<DollarOutlined style={{ color: '#722ed1' }} />}
              suffix="M"
              valueStyle={{ color: '#722ed1' }}
            />
            <Progress 
              percent={68} 
              showInfo={false} 
              strokeColor="#722ed1"
              style={{ marginTop: '8px' }}
            />
          </Card>
        </Col>
      </Row>

      {/* 平台分布和最近活动 */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <Card
            title="平台分布"
            style={{ borderRadius: '12px', height: '400px' }}
          >
            <div style={{ padding: '20px 0' }}>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Facebook</span>
                  <span style={{ fontWeight: 'bold' }}>45%</span>
                </div>
                <Progress percent={45} strokeColor="#1877f2" showInfo={false} />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Google</span>
                  <span style={{ fontWeight: 'bold' }}>28%</span>
                </div>
                <Progress percent={28} strokeColor="#ea4335" showInfo={false} />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>TikTok</span>
                  <span style={{ fontWeight: 'bold' }}>15%</span>
                </div>
                <Progress percent={15} strokeColor="#000000" showInfo={false} />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Microsoft</span>
                  <span style={{ fontWeight: 'bold' }}>8%</span>
                </div>
                <Progress percent={8} strokeColor="#00a4ef" showInfo={false} />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span>Snapchat</span>
                  <span style={{ fontWeight: 'bold' }}>4%</span>
                </div>
                <Progress percent={4} strokeColor="#fffc00" showInfo={false} />
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card
            title="最近活动"
            style={{ borderRadius: '12px', height: '400px' }}
          >
            <List
              dataSource={recentActivities}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={
                      <Avatar style={{ backgroundColor: '#f0f0f0' }}>
                        {getPlatformIcon(item.platform)}
                      </Avatar>
                    }
                    title={
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 'bold' }}>{item.title}</span>
                        <Tag color={getStatusColor(item.status)}>
                          {getStatusText(item.status)}
                        </Tag>
                      </div>
                    }
                    description={
                      <div>
                        <div>{item.description}</div>
                        <p style={{ color: '#999', fontSize: '12px' }}>
                          {item.time}
                        </p>
                      </div>
                    }
                  />
                </List.Item>
              )}
              pagination={false}
            />
          </Card>
        </Col>
      </Row>

      {/* 趋势图表区域 */}
      <Row gutter={[24, 24]} style={{ marginTop: '24px' }}>
        <Col span={24}>
          <Card
            title={
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <RiseOutlined style={{ color: '#1890ff' }} />
                <span>开户趋势</span>
              </div>
            }
            style={{ borderRadius: '12px' }}
          >
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={12}>
                <div style={{ marginBottom: '20px' }}>
                  <Title level={4}>月度开户统计</Title>
                  <div style={{ 
                    height: '200px', 
                    display: 'flex', 
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '20px 0'
                  }}>
                    {[
                      { month: '2024年10月', count: 45, color: '#1890ff' },
                      { month: '2024年11月', count: 52, color: '#52c41a' },
                      { month: '2024年12月', count: 38, color: '#faad14' },
                      { month: '2025年1月', count: 28, color: '#f5222d' }
                    ].map((item, index) => (
                      <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '100px', fontSize: '12px', color: '#666' }}>
                          {item.month}
                        </div>
                        <div style={{ flex: 1, position: 'relative' }}>
                          <div style={{
                            height: '24px',
                            backgroundColor: '#f0f0f0',
                            borderRadius: '12px',
                            position: 'relative',
                            overflow: 'hidden'
                          }}>
                            <div style={{
                              width: `${(item.count / 60) * 100}%`,
                              height: '100%',
                              backgroundColor: item.color,
                              borderRadius: '12px',
                              transition: 'width 0.3s ease'
                            }} />
                          </div>
                        </div>
                        <div style={{ 
                          width: '40px', 
                          textAlign: 'right', 
                          fontSize: '14px', 
                          fontWeight: 'bold',
                          color: item.color
                        }}>
                          {item.count}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Col>
              
              <Col xs={24} lg={12}>
                <div style={{ marginBottom: '20px' }}>
                  <Title level={4}>平台分布趋势</Title>
                  <div style={{ 
                    height: '200px', 
                    display: 'flex', 
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '20px 0'
                  }}>
                    {[
                      { platform: 'Facebook', current: 35, previous: 30, color: '#1877f2' },
                      { platform: 'Google', current: 28, previous: 25, color: '#ea4335' },
                      { platform: 'TikTok', current: 22, previous: 18, color: '#000000' },
                      { platform: 'Microsoft', current: 15, previous: 12, color: '#00a4ef' }
                    ].map((item, index) => (
                      <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '80px', fontSize: '12px', color: '#666' }}>
                          {item.platform}
                        </div>
                        <div style={{ flex: 1, position: 'relative' }}>
                          <div style={{
                            height: '20px',
                            backgroundColor: '#f0f0f0',
                            borderRadius: '10px',
                            position: 'relative',
                            overflow: 'hidden'
                          }}>
                            <div style={{
                              width: `${(item.current / 40) * 100}%`,
                              height: '100%',
                              backgroundColor: item.color,
                              borderRadius: '10px',
                              transition: 'width 0.3s ease'
                            }} />
                          </div>
                        </div>
                        <div style={{ 
                          width: '60px', 
                          textAlign: 'right', 
                          fontSize: '12px'
                        }}>
                          <div style={{ color: item.color, fontWeight: 'bold' }}>
                            {item.current}%
                          </div>
                          <div style={{ color: '#999', fontSize: '10px' }}>
                            {item.current > item.previous ? '+' : ''}{item.current - item.previous}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Col>
            </Row>
            
            <Divider />
            
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={8}>
                <Card size="small" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff', marginBottom: '8px' }}>
                    163
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>本月新增开户</div>
                  <div style={{ fontSize: '10px', color: '#52c41a', marginTop: '4px' }}>
                    ↑ 12.5% 较上月
                  </div>
                </Card>
              </Col>
              <Col xs={24} lg={8}>
                <Card size="small" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a', marginBottom: '8px' }}>
                    2.3天
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>平均审核时长</div>
                  <div style={{ fontSize: '10px', color: '#52c41a', marginTop: '4px' }}>
                    ↓ 0.5天 较上月
                  </div>
                </Card>
              </Col>
              <Col xs={24} lg={8}>
                <Card size="small" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#faad14', marginBottom: '8px' }}>
                    96.8%
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>开户成功率</div>
                  <div style={{ fontSize: '10px', color: '#52c41a', marginTop: '4px' }}>
                    ↑ 1.2% 较上月
                  </div>
                </Card>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
