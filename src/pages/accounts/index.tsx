import React, { useState } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Table, 
  Button, 
  Space, 
  Modal, 
  Form, 
  Input, 
  Select, 
  Tag, 
  Typography,
  Tooltip,
  Badge,
  Avatar,
  Descriptions,
  Timeline,
  Divider,
  Alert,
  Switch,
  message
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  EyeOutlined, 
  DeleteOutlined,
  ReloadOutlined,
  LinkOutlined,
  UnlinkOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;

interface AccountData {
  key: string;
  accountId: string;
  platform: string;
  accountName: string;
  companyName: string;
  status: 'active' | 'suspended' | 'pending' | 'inactive';
  balance: number;
  currency: string;
  createdAt: string;
  lastLogin: string;
  manager: string;
  linkedAccounts: string[];
}

const AccountManagement: React.FC = () => {
  const [accountModalVisible, setAccountModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [linkModalVisible, setLinkModalVisible] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<AccountData | null>(null);
  const [form] = Form.useForm();
  const [linkForm] = Form.useForm();

  // 模拟数据
  const accountData: AccountData[] = [
    {
      key: '1',
      accountId: 'FB-001',
      platform: 'Facebook',
      accountName: 'VisionLine广告账户',
      companyName: 'VisionLine科技有限公司',
      status: 'active',
      balance: 15000.50,
      currency: 'USD',
      createdAt: '2024-12-01',
      lastLogin: '2025-01-15 14:30',
      manager: '张三',
      linkedAccounts: ['GG-001', 'TT-001']
    },
    {
      key: '2',
      accountId: 'GG-001',
      platform: 'Google',
      accountName: 'VisionLine搜索广告',
      companyName: 'VisionLine科技有限公司',
      status: 'active',
      balance: 8500.75,
      currency: 'USD',
      createdAt: '2024-12-05',
      lastLogin: '2025-01-15 16:45',
      manager: '李四',
      linkedAccounts: ['FB-001']
    },
    {
      key: '3',
      accountId: 'TT-001',
      platform: 'TikTok',
      accountName: 'VisionLine短视频广告',
      companyName: 'VisionLine科技有限公司',
      status: 'pending',
      balance: 0.00,
      currency: 'USD',
      createdAt: '2025-01-10',
      lastLogin: '2025-01-12 09:15',
      manager: '王五',
      linkedAccounts: ['FB-001']
    },
    {
      key: '4',
      accountId: 'MS-001',
      platform: 'Microsoft',
      accountName: 'VisionLine必应广告',
      companyName: 'VisionLine科技有限公司',
      status: 'suspended',
      balance: 3200.00,
      currency: 'USD',
      createdAt: '2024-11-20',
      lastLogin: '2025-01-08 11:20',
      manager: '赵六',
      linkedAccounts: []
    }
  ];

  const columns = [
    {
      title: '账户ID',
      dataIndex: 'accountId',
      key: 'accountId',
      render: (accountId: string) => (
        <Text strong>{accountId}</Text>
      )
    },
    {
      title: '平台',
      dataIndex: 'platform',
      key: 'platform',
      render: (platform: string) => (
        <Tag color={getPlatformColor(platform)}>{platform}</Tag>
      )
    },
    {
      title: '账户名称',
      dataIndex: 'accountName',
      key: 'accountName',
      ellipsis: true
    },
    {
      title: '公司名称',
      dataIndex: 'companyName',
      key: 'companyName',
      ellipsis: true
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusConfig = {
          active: { color: 'green', text: '正常', icon: <CheckCircleOutlined /> },
          suspended: { color: 'red', text: '暂停', icon: <CloseCircleOutlined /> },
          pending: { color: 'orange', text: '待审核', icon: <ClockCircleOutlined /> },
          inactive: { color: 'default', text: '未激活', icon: <ExclamationCircleOutlined /> }
        };
        const config = statusConfig[status as keyof typeof statusConfig];
        return (
          <Badge 
            status={config.color as any} 
            text={
              <Space>
                {config.icon}
                {config.text}
              </Space>
            } 
          />
        );
      }
    },
    {
      title: '余额',
      dataIndex: 'balance',
      key: 'balance',
      render: (balance: number, record: AccountData) => (
        <Text strong style={{ color: balance > 0 ? '#52c41a' : '#999' }}>
          {record.currency} {balance.toLocaleString()}
        </Text>
      )
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '最后登录',
      dataIndex: 'lastLogin',
      key: 'lastLogin',
    },
    {
      title: '负责人',
      dataIndex: 'manager',
      key: 'manager',
    },
    {
      title: '关联账户',
      dataIndex: 'linkedAccounts',
      key: 'linkedAccounts',
      render: (linkedAccounts: string[]) => (
        <div>
          {linkedAccounts.length > 0 ? (
            <Space>
              <LinkOutlined style={{ color: '#1890ff' }} />
              <Text type="secondary">{linkedAccounts.length}个账户</Text>
            </Space>
          ) : (
            <Text type="secondary">无关联账户</Text>
          )}
        </div>
      )
    },
    {
      title: '操作',
      key: 'action',
      render: (record: AccountData) => (
        <Space size="middle">
          <Tooltip title="查看详情">
            <Button 
              type="link" 
              icon={<EyeOutlined />} 
              size="small"
              onClick={() => handleViewDetail(record)}
            />
          </Tooltip>
          <Tooltip title="编辑账户">
            <Button 
              type="link" 
              icon={<EditOutlined />} 
              size="small"
              onClick={() => handleEditAccount(record)}
            />
          </Tooltip>
          <Tooltip title="关联账户">
            <Button 
              type="link" 
              icon={<LinkOutlined />} 
              size="small"
              onClick={() => handleLinkAccount(record)}
            />
          </Tooltip>
          <Tooltip title="删除账户">
            <Button 
              type="link" 
              danger
              icon={<DeleteOutlined />} 
              size="small"
              onClick={() => handleDeleteAccount(record)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const getPlatformColor = (platform: string) => {
    const colors: { [key: string]: string } = {
      'Facebook': '#1877f2',
      'Google': '#ea4335',
      'TikTok': '#000000',
      'Microsoft': '#00a4ef',
      'Snapchat': '#fffc00'
    };
    return colors[platform] || '#666';
  };

  const handleViewDetail = (record: AccountData) => {
    setSelectedAccount(record);
    setDetailModalVisible(true);
  };

  const handleEditAccount = (record: AccountData) => {
    setSelectedAccount(record);
    form.setFieldsValue({
      accountId: record.accountId,
      platform: record.platform,
      accountName: record.accountName,
      companyName: record.companyName,
      status: record.status,
      balance: record.balance,
      currency: record.currency,
      manager: record.manager
    });
    setAccountModalVisible(true);
  };

  const handleLinkAccount = (record: AccountData) => {
    setSelectedAccount(record);
    linkForm.setFieldsValue({
      currentAccount: record.accountId,
      linkedAccounts: record.linkedAccounts
    });
    setLinkModalVisible(true);
  };

  const handleDeleteAccount = (record: AccountData) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除账户 ${record.accountId} 吗？此操作不可恢复。`,
      okText: '确认删除',
      okType: 'danger',
      cancelText: '取消',
      onOk() {
        message.success('账户删除成功');
        // 这里应该调用API删除数据
      }
    });
  };

  const handleAccountSubmit = () => {
    form.validateFields().then(values => {
      console.log('保存账户:', values);
      setAccountModalVisible(false);
      form.resetFields();
      message.success('账户信息保存成功');
      // 这里应该调用API保存数据
    });
  };

  const handleLinkSubmit = () => {
    linkForm.validateFields().then(values => {
      console.log('关联账户:', values);
      setLinkModalVisible(false);
      linkForm.resetFields();
      message.success('账户关联成功');
      // 这里应该调用API保存数据
    });
  };

  const handleStatusChange = (checked: boolean, record: AccountData) => {
    const newStatus = checked ? 'active' : 'suspended';
    message.success(`账户 ${record.accountId} 状态已更新为${newStatus === 'active' ? '正常' : '暂停'}`);
    // 这里应该调用API更新状态
  };

  // 统计数据
  const totalAccounts = accountData.length;
  const activeAccounts = accountData.filter(acc => acc.status === 'active').length;
  const suspendedAccounts = accountData.filter(acc => acc.status === 'suspended').length;
  const pendingAccounts = accountData.filter(acc => acc.status === 'pending').length;

  return (
    <div style={{ padding: '24px' }}>
      <Title level={2}>账户管理</Title>
      
      {/* 统计卡片 */}
      <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <div style={{ textAlign: 'center' }}>
              <Title level={3} style={{ color: '#1890ff', margin: 0 }}>{totalAccounts}</Title>
              <Text type="secondary">总账户数</Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <div style={{ textAlign: 'center' }}>
              <Title level={3} style={{ color: '#52c41a', margin: 0 }}>{activeAccounts}</Title>
              <Text type="secondary">正常账户</Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <div style={{ textAlign: 'center' }}>
              <Title level={3} style={{ color: '#faad14', margin: 0 }}>{suspendedAccounts}</Title>
              <Text type="secondary">暂停账户</Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <div style={{ textAlign: 'center' }}>
              <Title level={3} style={{ color: '#ff4d4f', margin: 0 }}>{pendingAccounts}</Title>
              <Text type="secondary">待审核</Text>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 操作按钮 */}
      <Row style={{ marginBottom: '24px' }}>
        <Col span={24}>
          <Space>
            <Button 
              type="primary" 
              icon={<PlusOutlined />}
              onClick={() => setAccountModalVisible(true)}
            >
              新增账户
            </Button>
            <Button icon={<ReloadOutlined />}>
              刷新数据
            </Button>
          </Space>
        </Col>
      </Row>

      {/* 账户列表 */}
      <Card title="账户列表" style={{ borderRadius: '12px' }}>
        <Table
          columns={columns}
          dataSource={accountData}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `第 ${range[0]}-${range[1]} 条，共 ${total} 条`
          }}
          scroll={{ x: 1400 }}
        />
      </Card>

      {/* 账户详情模态框 */}
      <Modal
        title="账户详情"
        visible={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={null}
        width={800}
      >
        {selectedAccount && (
          <div>
            <Descriptions title="基本信息" bordered column={2} style={{ marginBottom: '24px' }}>
              <Descriptions.Item label="账户ID">{selectedAccount.accountId}</Descriptions.Item>
              <Descriptions.Item label="平台">
                <Tag color={getPlatformColor(selectedAccount.platform)}>
                  {selectedAccount.platform}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="账户名称">{selectedAccount.accountName}</Descriptions.Item>
              <Descriptions.Item label="公司名称">{selectedAccount.companyName}</Descriptions.Item>
              <Descriptions.Item label="状态">
                <Badge 
                  status={selectedAccount.status === 'active' ? 'success' : 'error'} 
                  text={selectedAccount.status === 'active' ? '正常' : '异常'}
                />
              </Descriptions.Item>
              <Descriptions.Item label="余额">
                <Text strong style={{ color: selectedAccount.balance > 0 ? '#52c41a' : '#999' }}>
                  {selectedAccount.currency} {selectedAccount.balance.toLocaleString()}
                </Text>
              </Descriptions.Item>
              <Descriptions.Item label="创建时间">{selectedAccount.createdAt}</Descriptions.Item>
              <Descriptions.Item label="最后登录">{selectedAccount.lastLogin}</Descriptions.Item>
              <Descriptions.Item label="负责人">{selectedAccount.manager}</Descriptions.Item>
              <Descriptions.Item label="关联账户">
                {selectedAccount.linkedAccounts.length > 0 ? 
                  selectedAccount.linkedAccounts.join(', ') : '无'
                }
              </Descriptions.Item>
            </Descriptions>

            <Divider />

            <div style={{ marginBottom: '16px' }}>
              <Text strong>账户状态控制</Text>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Text>账户状态:</Text>
              <Switch
                checked={selectedAccount.status === 'active'}
                onChange={(checked) => handleStatusChange(checked, selectedAccount)}
                checkedChildren="正常"
                unCheckedChildren="暂停"
              />
            </div>
          </div>
        )}
      </Modal>

      {/* 编辑账户模态框 */}
      <Modal
        title="编辑账户"
        visible={accountModalVisible}
        onOk={handleAccountSubmit}
        onCancel={() => setAccountModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="accountId"
                label="账户ID"
                rules={[{ required: true, message: '请输入账户ID' }]}
              >
                <Input placeholder="输入账户ID" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="platform"
                label="平台"
                rules={[{ required: true, message: '请选择平台' }]}
              >
                <Select placeholder="选择平台">
                  <Option value="facebook">Facebook</Option>
                  <Option value="google">Google</Option>
                  <Option value="tiktok">TikTok</Option>
                  <Option value="microsoft">Microsoft</Option>
                  <Option value="snapchat">Snapchat</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="accountName"
                label="账户名称"
                rules={[{ required: true, message: '请输入账户名称' }]}
              >
                <Input placeholder="输入账户名称" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="companyName"
                label="公司名称"
                rules={[{ required: true, message: '请输入公司名称' }]}
              >
                <Input placeholder="输入公司名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="status"
                label="状态"
                rules={[{ required: true, message: '请选择状态' }]}
              >
                <Select placeholder="选择状态">
                  <Option value="active">正常</Option>
                  <Option value="suspended">暂停</Option>
                  <Option value="pending">待审核</Option>
                  <Option value="inactive">未激活</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="manager"
                label="负责人"
                rules={[{ required: true, message: '请输入负责人' }]}
              >
                <Input placeholder="输入负责人姓名" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="description"
            label="备注"
          >
            <TextArea rows={3} placeholder="输入备注信息" />
          </Form.Item>
        </Form>
      </Modal>

      {/* 关联账户模态框 */}
      <Modal
        title="关联账户"
        visible={linkModalVisible}
        onOk={handleLinkSubmit}
        onCancel={() => setLinkModalVisible(false)}
        width={500}
      >
        <Form form={linkForm} layout="vertical">
          <Form.Item
            name="currentAccount"
            label="当前账户"
          >
            <Input disabled />
          </Form.Item>
          <Form.Item
            name="linkedAccounts"
            label="关联账户"
          >
            <Select
              mode="multiple"
              placeholder="选择要关联的账户"
              style={{ width: '100%' }}
            >
              {accountData
                .filter(acc => acc.accountId !== selectedAccount?.accountId)
                .map(acc => (
                  <Option key={acc.accountId} value={acc.accountId}>
                    {acc.accountId} - {acc.platform}
                  </Option>
                ))
              }
            </Select>
          </Form.Item>
          <Alert
            message="关联账户说明"
            description="关联账户后，可以在一个界面中同时管理多个相关账户，便于批量操作和数据统计。"
            type="info"
            showIcon
            style={{ marginBottom: '16px' }}
          />
        </Form>
      </Modal>
    </div>
  );
};

export default AccountManagement;
