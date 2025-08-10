import React, { useState } from 'react';
import { Layout, Menu, Typography, Badge, Avatar } from 'antd';
import { BellOutlined, UserOutlined } from '@ant-design/icons';
import { history, useLocation } from 'umi';
import type { MenuProps } from 'antd';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

interface MenuItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  {
    key: '/dashboard',
    label: '仪表盘',
  },
  {
    key: '/user/list',
    label: '基础数据',
    children: [
      {
        key: '/user/list',
        label: '用户列表',
      },
    ],
  },
  {
    key: '/sales',
    label: '销售管理',
  },
  {
    key: '/tiktok',
    label: 'TikTok开户',
  },
  {
    key: '/microsoft',
    label: 'Microsoft开户',
  },
  {
    key: '/snapchat',
    label: 'Snapchat开户',
  },
  {
    key: '/media',
    label: '媒体资产',
  },
];

const MainLayout: React.FC = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    history.push(key);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ 
        background: '#001529', 
        padding: '0 24px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between' 
      }}>
        <Title level={3} style={{ color: 'white', margin: 0 }}>
          中枢业务平台
        </Title>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Badge count={5}>
            <BellOutlined style={{ color: 'white', fontSize: '18px' }} />
          </Badge>
          <Avatar icon={<UserOutlined />} />
        </div>
      </Header>
      
      <Layout>
        <Sider 
          width={200} 
          collapsible 
          collapsed={collapsed}
          onCollapse={setCollapsed}
          style={{ background: '#001529' }}
        >
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            style={{ height: '100%', borderRight: 0, background: '#001529' }}
            items={menuItems}
            onClick={handleMenuClick}
            theme="dark"
          />
        </Sider>
        
        <Layout style={{ padding: '24px' }}>
          <Content style={{ 
            background: '#fff', 
            padding: '24px', 
            margin: 0, 
            minHeight: 280,
            borderRadius: '6px'
          }}>
            {children}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
