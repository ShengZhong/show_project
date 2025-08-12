import React, { useState } from 'react';
import { Layout, Menu, Typography, Badge, Avatar, Button, Space, Tooltip } from 'antd';
import { 
  BellOutlined, 
  UserOutlined, 
  DashboardOutlined,
  CreditCardOutlined,
  UnorderedListOutlined,
  SettingOutlined,
  QuestionCircleOutlined,
  MessageOutlined
} from '@ant-design/icons';
import { history, useLocation } from 'umi';
import type { MenuProps } from 'antd';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

interface MenuItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
}

interface MainLayoutProps {
  children: React.ReactNode;
}

const menuItems: MenuItem[] = [
  {
    key: '/dashboard',
    label: '概览',
    icon: <DashboardOutlined />,
  },
  {
    key: '/account',
    label: '开户管理',
    icon: <CreditCardOutlined />,
    children: [
      {
        key: '/account/application',
        label: '开户申请',
      },
      {
        key: '/account/records',
        label: '开户记录',
      },
    ],
  },
  {
    key: '/quota',
    label: '额度管理',
    icon: <CreditCardOutlined />,
  },
  {
    key: '/accounts',
    label: '账户管理',
    icon: <UnorderedListOutlined />,
  },
  {
    key: '/enterprise',
    label: '企业管理',
    icon: <SettingOutlined />,
  },
];

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const handleMenuClick: MenuProps['onClick'] = ({ key }: { key: string }) => {
    history.push(key);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ 
        background: '#1e40af', 
        padding: '0 24px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Title level={3} style={{ color: 'white', margin: 0, fontWeight: 'bold' }}>
            VisionLine
          </Title>
          <div style={{ 
            background: 'rgba(255,255,255,0.1)', 
            padding: '8px 16px', 
            borderRadius: '20px',
            color: 'white',
            fontSize: '14px'
          }}>
            跑量Tips | 如遇掉包,可尝试Google PWA永久包 →
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Tooltip title="意见反馈">
            <Button type="text" icon={<MessageOutlined />} style={{ color: 'white' }} />
          </Tooltip>
          <Tooltip title="帮助中心">
            <Button type="text" icon={<QuestionCircleOutlined />} style={{ color: 'white' }} />
          </Tooltip>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'white' }}>
            <Text style={{ color: 'white', fontSize: '12px' }}>测试结算主体全称1126</Text>
            <Text style={{ color: 'white', fontSize: '12px' }}>lizhen612@domob.cn</Text>
          </div>
          <Avatar size="large" style={{ backgroundColor: '#f56a00' }}>李</Avatar>
        </div>
      </Header>
      
      <Layout>
        <Sider 
          width={240} 
          collapsible 
          collapsed={collapsed}
          onCollapse={setCollapsed}
          style={{ 
            background: 'white',
            borderRight: '1px solid #f0f0f0',
            boxShadow: '2px 0 8px rgba(0,0,0,0.1)'
          }}
        >
          <div style={{ 
            padding: '24px 16px', 
            borderBottom: '1px solid #f0f0f0',
            textAlign: 'center'
          }}>
            <Title level={4} style={{ margin: 0, color: '#1e40af' }}>
              VisionLine
            </Title>
          </div>
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            style={{ 
              height: 'calc(100% - 80px)', 
              borderRight: 0, 
              background: 'white'
            }}
            items={menuItems}
            onClick={handleMenuClick}
            theme="light"
          />
        </Sider>
        
        <Layout style={{ background: '#f5f5f5' }}>
          <Content style={{ 
            margin: '24px', 
            minHeight: 280,
            borderRadius: '8px',
            background: 'white',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            {children}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
