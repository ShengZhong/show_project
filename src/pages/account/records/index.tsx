import React, { useState } from 'react';
import { 
  Card, 
  Tabs, 
  Input, 
  Button, 
  Space, 
  Row, 
  Col, 
  Select, 
  Empty,
  Typography,
  Divider
} from 'antd';
import { 
  FacebookOutlined, 
  GoogleOutlined, 
  TikTokOutlined, 
  WindowsOutlined,
  InstagramOutlined,
  UploadOutlined,
  PlusOutlined,
  SearchOutlined,
  ReloadOutlined,
  DownOutlined
} from '@ant-design/icons';

const { TabPane } = Tabs;
const { Option } = Select;
const { Title, Text } = Typography;

interface PlatformData {
  key: string;
  label: string;
  icon: React.ReactNode;
  color: string;
}

const platforms: PlatformData[] = [
  {
    key: 'facebook',
    label: 'Facebook',
    icon: <FacebookOutlined style={{ fontSize: '24px', color: '#1877f2' }} />,
    color: '#1877f2'
  },
  {
    key: 'google',
    label: 'Google',
    icon: <GoogleOutlined style={{ fontSize: '24px', color: '#ea4335' }} />,
    color: '#ea4335'
  },
  {
    key: 'tiktok',
    label: 'TikTok',
    icon: <TikTokOutlined style={{ fontSize: '24px', color: '#000000' }} />,
    color: '#000000'
  },
  {
    key: 'microsoft',
    label: 'Microsoft',
    icon: <WindowsOutlined style={{ fontSize: '24px', color: '#00a4ef' }} />,
    color: '#00a4ef'
  },
  {
    key: 'snapchat',
    label: 'Snapchat',
    icon: <InstagramOutlined style={{ fontSize: '24px', color: '#fffc00' }} />,
    color: '#fffc00'
  }
];

const AccountRecords: React.FC = () => {
  const [activePlatform, setActivePlatform] = useState('facebook');
  const [expanded, setExpanded] = useState(false);

  const handlePlatformChange = (key: string) => {
    setActivePlatform(key);
  };

  const getCurrentPlatform = () => {
    return platforms.find(p => p.key === activePlatform) || platforms[0];
  };

  const currentPlatform = getCurrentPlatform();

  return (
    <div style={{ padding: '24px' }}>
      {/* 平台选择标签 */}
      <Card 
        bodyStyle={{ padding: '16px 24px' }}
        style={{ marginBottom: '24px', borderRadius: '12px' }}
      >
        <div style={{ display: 'flex', gap: '8px' }}>
          {platforms.map(platform => (
            <Button
              key={platform.key}
              type={activePlatform === platform.key ? 'primary' : 'default'}
              style={{
                height: '80px',
                width: '120px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                borderRadius: '12px',
                border: activePlatform === platform.key ? `2px solid ${platform.color}` : '1px solid #d9d9d9',
                background: activePlatform === platform.key ? `${platform.color}10` : 'white'
              }}
              onClick={() => handlePlatformChange(platform.key)}
            >
              {platform.icon}
              <Text style={{ 
                fontSize: '14px', 
                fontWeight: activePlatform === platform.key ? '600' : '400',
                color: activePlatform === platform.key ? platform.color : '#666'
              }}>
                {platform.label}
              </Text>
            </Button>
          ))}
        </div>
      </Card>

      {/* 页面标题 */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px', 
        marginBottom: '24px',
        padding: '0 8px'
      }}>
        {currentPlatform.icon}
        <Title level={3} style={{ margin: 0 }}>
          {currentPlatform.label} 开户记录
        </Title>
      </div>

      {/* 搜索筛选区域 */}
      <Card 
        bodyStyle={{ padding: '24px' }}
        style={{ marginBottom: '24px', borderRadius: '12px' }}
      >
        <Row gutter={[16, 16]}>
          <Col span={6}>
            <div>
              <Text style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                申请ID
              </Text>
              <Input placeholder="可输入多个" />
            </div>
          </Col>
          <Col span={6}>
            <div>
              <Text style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                账户ID
              </Text>
              <Input placeholder="可输入多个" />
            </div>
          </Col>
          <Col span={6}>
            <div>
              <Text style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                开户主体
              </Text>
              <Input placeholder="可输入多个" />
            </div>
          </Col>
          <Col span={6}>
            <div>
              <Text style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                开户状态
              </Text>
              <Select 
                placeholder="请选择开户状态" 
                style={{ width: '100%' }}
                suffixIcon={<DownOutlined />}
              >
                <Option value="pending">待审核</Option>
                <Option value="approved">已通过</Option>
                <Option value="rejected">已拒绝</Option>
                <Option value="processing">处理中</Option>
              </Select>
            </div>
          </Col>
        </Row>

        {/* 操作按钮 */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginTop: '24px'
        }}>
          <Space>
            <Button 
              type="text" 
              icon={<DownOutlined />}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? '收起' : '展开'}
            </Button>
            <Button icon={<ReloadOutlined />}>重置</Button>
            <Button type="primary" icon={<SearchOutlined />}>查询</Button>
          </Space>
          
          <Space>
            <Button icon={<UploadOutlined />}>↑数据导出</Button>
            <Button>录入申请</Button>
            <Button type="primary">去开户</Button>
          </Space>
        </div>
      </Card>

      {/* 数据展示区域 */}
      <Card 
        bodyStyle={{ 
          padding: '48px', 
          textAlign: 'center',
          minHeight: '400px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        style={{ borderRadius: '12px' }}
      >
        <Empty
          image={
            <div style={{ 
              fontSize: '64px', 
              color: '#d9d9d9',
              marginBottom: '16px'
            }}>
              📁
            </div>
          }
          description={
            <Text style={{ fontSize: '16px', color: '#666' }}>
              暂无数据
            </Text>
          }
        />
      </Card>

      {/* 底部版权信息 */}
      <div style={{ 
        textAlign: 'center', 
        marginTop: '48px', 
        padding: '24px',
        color: '#999',
        fontSize: '14px'
      }}>
        <div style={{ marginBottom: '8px' }}>
          <Text strong style={{ color: '#1e40af' }}>Vision Line</Text>
        </div>
        <div>©2025 蓝瀚互动技术部出品</div>
      </div>
    </div>
  );
};

export default AccountRecords;
