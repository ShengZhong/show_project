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
  Divider,
  Alert,
  Switch,
  message,
  Tabs,
  List,
  Upload,
  Image
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  EyeOutlined, 
  DeleteOutlined,
  ReloadOutlined,
  UserOutlined,
  TeamOutlined,
  SettingOutlined,
  FileTextOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ExclamationCircleOutlined,
  UploadOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;
const { TabPane } = Tabs;

interface EnterpriseData {
  key: string;
  enterpriseId: string;
  enterpriseName: string;
  industry: string;
  scale: string;
  status: 'active' | 'inactive' | 'pending';
  contactPerson: string;
  contactPhone: string;
  contactEmail: string;
  address: string;
  createdAt: string;
  accountCount: number;
  totalQuota: number;
}

interface ContactData {
  key: string;
  name: string;
  position: string;
  phone: string;
  email: string;
  isPrimary: boolean;
  department: string;
}

const EnterpriseManagement: React.FC = () => {
  const [enterpriseModalVisible, setEnterpriseModalVisible] = useState(false);
  const [contactModalVisible, setContactModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedEnterprise, setSelectedEnterprise] = useState<EnterpriseData | null>(null);
  const [selectedContact, setSelectedContact] = useState<ContactData | null>(null);
  const [form] = Form.useForm();
  const [contactForm] = Form.useForm();

  // 模拟企业数据
  const enterpriseData: EnterpriseData[] = [
    {
      key: '1',
      enterpriseId: 'ENT-001',
      enterpriseName: 'VisionLine科技有限公司',
      industry: '数字营销',
      scale: '100-500人',
      status: 'active',
      contactPerson: '张三',
      contactPhone: '13800138000',
      contactEmail: 'zhangsan@visionline.com',
      address: '北京市朝阳区建国路88号',
      createdAt: '2024-01-01',
      accountCount: 15,
      totalQuota: 500000
    },
    {
      key: '2',
      enterpriseId: 'ENT-002',
      enterpriseName: '未来广告传媒有限公司',
      industry: '广告传媒',
      scale: '50-100人',
      status: 'active',
      contactPerson: '李四',
      contactPhone: '13900139000',
      contactEmail: 'lisi@futuread.com',
      address: '上海市浦东新区陆家嘴金融区',
      createdAt: '2024-03-15',
      accountCount: 8,
      totalQuota: 300000
    },
    {
      key: '3',
      enterpriseId: 'ENT-003',
      enterpriseName: '创新数字营销集团',
      industry: '数字营销',
      scale: '500-1000人',
      status: 'pending',
      contactPerson: '王五',
      contactPhone: '13700137000',
      contactEmail: 'wangwu@innovation.com',
      address: '深圳市南山区科技园',
      createdAt: '2025-01-10',
      accountCount: 0,
      totalQuota: 0
    }
  ];

  // 模拟联系人数据
  const contactData: ContactData[] = [
    {
      key: '1',
      name: '张三',
      position: '总经理',
      phone: '13800138000',
      email: 'zhangsan@visionline.com',
      isPrimary: true,
      department: '管理层'
    },
    {
      key: '2',
      name: '李四',
      position: '技术总监',
      phone: '13900139000',
      email: 'lisi@visionline.com',
      isPrimary: false,
      department: '技术部'
    },
    {
      key: '3',
      name: '王五',
      position: '运营经理',
      phone: '13700137000',
      email: 'wangwu@visionline.com',
      isPrimary: false,
      department: '运营部'
    }
  ];

  const enterpriseColumns = [
    {
      title: '企业ID',
      dataIndex: 'enterpriseId',
      key: 'enterpriseId',
      render: (enterpriseId: string) => (
        <Text strong>{enterpriseId}</Text>
      )
    },
    {
      title: '企业名称',
      dataIndex: 'enterpriseName',
      key: 'enterpriseName',
      ellipsis: true
    },
    {
      title: '行业',
      dataIndex: 'industry',
      key: 'industry',
      render: (industry: string) => (
        <Tag color="blue">{industry}</Tag>
      )
    },
    {
      title: '规模',
      dataIndex: 'scale',
      key: 'scale',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusConfig = {
          active: { color: 'green', text: '正常', icon: <CheckCircleOutlined /> },
          inactive: { color: 'red', text: '停用', icon: <CloseCircleOutlined /> },
          pending: { color: 'orange', text: '待审核', icon: <ExclamationCircleOutlined /> }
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
      title: '联系人',
      dataIndex: 'contactPerson',
      key: 'contactPerson',
    },
    {
      title: '联系电话',
      dataIndex: 'contactPhone',
      key: 'contactPhone',
    },
    {
      title: '账户数量',
      dataIndex: 'accountCount',
      key: 'accountCount',
      render: (count: number) => (
        <Tag color={count > 0 ? 'green' : 'default'}>{count}个</Tag>
      )
    },
    {
      title: '总额度',
      dataIndex: 'totalQuota',
      key: 'totalQuota',
      render: (quota: number) => (
        <Text strong style={{ color: quota > 0 ? '#52c41a' : '#999' }}>
          ${quota.toLocaleString()}
        </Text>
      )
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'action',
      render: (record: EnterpriseData) => (
        <Space size="middle">
          <Tooltip title="查看详情">
            <Button 
              type="link" 
              icon={<EyeOutlined />} 
              size="small"
              onClick={() => handleViewDetail(record)}
            />
          </Tooltip>
          <Tooltip title="编辑企业">
            <Button 
              type="link" 
              icon={<EditOutlined />} 
              size="small"
              onClick={() => handleEditEnterprise(record)}
            />
          </Tooltip>
          <Tooltip title="管理联系人">
            <Button 
              type="link" 
              icon={<TeamOutlined />} 
              size="small"
              onClick={() => handleManageContacts(record)}
            />
          </Tooltip>
          <Tooltip title="删除企业">
            <Button 
              type="link" 
              danger
              icon={<DeleteOutlined />} 
              size="small"
              onClick={() => handleDeleteEnterprise(record)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const contactColumns = [
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: ContactData) => (
        <Space>
          <Avatar icon={<UserOutlined />} />
          <Text strong>{name}</Text>
          {record.isPrimary && <Tag color="green">主要联系人</Tag>}
        </Space>
      )
    },
    {
      title: '职位',
      dataIndex: 'position',
      key: 'position',
    },
    {
      title: '部门',
      dataIndex: 'department',
      key: 'department',
    },
    {
      title: '联系电话',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: '操作',
      key: 'action',
      render: (record: ContactData) => (
        <Space size="middle">
          <Tooltip title="编辑联系人">
            <Button 
              type="link" 
              icon={<EditOutlined />} 
              size="small"
              onClick={() => handleEditContact(record)}
            />
          </Tooltip>
          <Tooltip title="删除联系人">
            <Button 
              type="link" 
              danger
              icon={<DeleteOutlined />} 
              size="small"
              onClick={() => handleDeleteContact(record)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const handleViewDetail = (record: EnterpriseData) => {
    setSelectedEnterprise(record);
    setDetailModalVisible(true);
  };

  const handleEditEnterprise = (record: EnterpriseData) => {
    setSelectedEnterprise(record);
    form.setFieldsValue({
      enterpriseId: record.enterpriseId,
      enterpriseName: record.enterpriseName,
      industry: record.industry,
      scale: record.scale,
      status: record.status,
      contactPerson: record.contactPerson,
      contactPhone: record.contactPhone,
      contactEmail: record.contactEmail,
      address: record.address
    });
    setEnterpriseModalVisible(true);
  };

  const handleManageContacts = (record: EnterpriseData) => {
    setSelectedEnterprise(record);
    setContactModalVisible(true);
  };

  const handleEditContact = (record: ContactData) => {
    setSelectedContact(record);
    contactForm.setFieldsValue({
      name: record.name,
      position: record.position,
      phone: record.phone,
      email: record.email,
      isPrimary: record.isPrimary,
      department: record.department
    });
  };

  const handleDeleteEnterprise = (record: EnterpriseData) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除企业 ${record.enterpriseName} 吗？此操作不可恢复。`,
      okText: '确认删除',
      okType: 'danger',
      cancelText: '取消',
      onOk() {
        message.success('企业删除成功');
        // 这里应该调用API删除数据
      }
    });
  };

  const handleDeleteContact = (record: ContactData) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除联系人 ${record.name} 吗？`,
      okText: '确认删除',
      okType: 'danger',
      cancelText: '取消',
      onOk() {
        message.success('联系人删除成功');
        // 这里应该调用API删除数据
      }
    });
  };

  const handleEnterpriseSubmit = () => {
    form.validateFields().then(values => {
      console.log('保存企业:', values);
      setEnterpriseModalVisible(false);
      form.resetFields();
      message.success('企业信息保存成功');
      // 这里应该调用API保存数据
    });
  };

  const handleContactSubmit = () => {
    contactForm.validateFields().then(values => {
      console.log('保存联系人:', values);
      message.success('联系人信息保存成功');
      contactForm.resetFields();
      // 这里应该调用API保存数据
    });
  };

  // 统计数据
  const totalEnterprises = enterpriseData.length;
  const activeEnterprises = enterpriseData.filter(ent => ent.status === 'active').length;
  const pendingEnterprises = enterpriseData.filter(ent => ent.status === 'pending').length;
  const totalContacts = contactData.length;

  return (
    <div style={{ padding: '24px' }}>
      <Title level={2}>企业管理</Title>
      
      {/* 统计卡片 */}
      <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <div style={{ textAlign: 'center' }}>
              <Title level={3} style={{ color: '#1890ff', margin: 0 }}>{totalEnterprises}</Title>
              <Text type="secondary">总企业数</Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <div style={{ textAlign: 'center' }}>
              <Title level={3} style={{ color: '#52c41a', margin: 0 }}>{activeEnterprises}</Title>
              <Text type="secondary">正常企业</Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <div style={{ textAlign: 'center' }}>
              <Title level={3} style={{ color: '#faad14', margin: 0 }}>{pendingEnterprises}</Title>
              <Text type="secondary">待审核</Text>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <div style={{ textAlign: 'center' }}>
              <Title level={3} style={{ color: '#722ed1', margin: 0 }}>{totalContacts}</Title>
              <Text type="secondary">联系人总数</Text>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 主要内容区域 */}
      <Card style={{ borderRadius: '12px' }}>
        <Tabs defaultActiveKey="enterprises">
          <TabPane 
            tab={
              <span>
                <FileTextOutlined />
                企业信息
              </span>
            } 
            key="enterprises"
          >
            {/* 操作按钮 */}
            <Row style={{ marginBottom: '24px' }}>
              <Col span={24}>
                <Space>
                  <Button 
                    type="primary" 
                    icon={<PlusOutlined />}
                    onClick={() => setEnterpriseModalVisible(true)}
                  >
                    新增企业
                  </Button>
                  <Button icon={<ReloadOutlined />}>
                    刷新数据
                  </Button>
                </Space>
              </Col>
            </Row>

            {/* 企业列表 */}
            <Table
              columns={enterpriseColumns}
              dataSource={enterpriseData}
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) => 
                  `第 ${range[0]}-${range[1]} 条，共 ${total} 条`
              }}
              scroll={{ x: 1400 }}
            />
          </TabPane>

          <TabPane 
            tab={
              <span>
                <TeamOutlined />
                联系人管理
              </span>
            } 
            key="contacts"
          >
            {/* 联系人操作按钮 */}
            <Row style={{ marginBottom: '24px' }}>
              <Col span={24}>
                <Space>
                  <Button 
                    type="primary" 
                    icon={<PlusOutlined />}
                    onClick={() => {
                      setSelectedContact(null);
                      contactForm.resetFields();
                    }}
                  >
                    新增联系人
                  </Button>
                  <Button icon={<ReloadOutlined />}>
                    刷新数据
                  </Button>
                </Space>
              </Col>
            </Row>

            {/* 联系人列表 */}
            <Table
              columns={contactColumns}
              dataSource={contactData}
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) => 
                  `第 ${range[0]}-${range[1]} 条，共 ${total} 条`
              }}
            />
          </TabPane>

          <TabPane 
            tab={
              <span>
                <SettingOutlined />
                企业设置
              </span>
            } 
            key="settings"
          >
            <div style={{ padding: '20px 0' }}>
              <Alert
                message="企业设置功能"
                description="企业设置功能正在开发中，包括权限配置、工作流设置、通知配置等高级功能。"
                type="info"
                showIcon
                style={{ marginBottom: '16px' }}
              />
              <Card title="基础设置" style={{ marginBottom: '16px' }}>
                <Row gutter={[16, 16]}>
                  <Col span={12}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text>自动审核开户申请</Text>
                      <Switch defaultChecked />
                    </div>
                  </Col>
                  <Col span={12}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text>邮件通知</Text>
                      <Switch defaultChecked />
                    </div>
                  </Col>
                  <Col span={12}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text>短信通知</Text>
                      <Switch />
                    </div>
                  </Col>
                  <Col span={12}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text>数据导出权限</Text>
                      <Switch defaultChecked />
                    </div>
                  </Col>
                </Row>
              </Card>
            </div>
          </TabPane>
        </Tabs>
      </Card>

      {/* 企业详情模态框 */}
      <Modal
        title="企业详情"
        visible={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={null}
        width={800}
      >
        {selectedEnterprise && (
          <div>
            <Descriptions title="基本信息" bordered column={2} style={{ marginBottom: '24px' }}>
              <Descriptions.Item label="企业ID">{selectedEnterprise.enterpriseId}</Descriptions.Item>
              <Descriptions.Item label="企业名称">{selectedEnterprise.enterpriseName}</Descriptions.Item>
              <Descriptions.Item label="行业">
                <Tag color="blue">{selectedEnterprise.industry}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="规模">{selectedEnterprise.scale}</Descriptions.Item>
              <Descriptions.Item label="状态">
                <Badge 
                  status={selectedEnterprise.status === 'active' ? 'success' : 'error'} 
                  text={selectedEnterprise.status === 'active' ? '正常' : '异常'}
                />
              </Descriptions.Item>
              <Descriptions.Item label="创建时间">{selectedEnterprise.createdAt}</Descriptions.Item>
              <Descriptions.Item label="联系人">{selectedEnterprise.contactPerson}</Descriptions.Item>
              <Descriptions.Item label="联系电话">{selectedEnterprise.contactPhone}</Descriptions.Item>
              <Descriptions.Item label="联系邮箱">{selectedEnterprise.contactEmail}</Descriptions.Item>
              <Descriptions.Item label="地址" span={2}>{selectedEnterprise.address}</Descriptions.Item>
              <Descriptions.Item label="账户数量">
                <Tag color={selectedEnterprise.accountCount > 0 ? 'green' : 'default'}>
                  {selectedEnterprise.accountCount}个
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="总额度">
                <Text strong style={{ color: selectedEnterprise.totalQuota > 0 ? '#52c41a' : '#999' }}>
                  ${selectedEnterprise.totalQuota.toLocaleString()}
                </Text>
              </Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>

      {/* 编辑企业模态框 */}
      <Modal
        title="编辑企业"
        visible={enterpriseModalVisible}
        onOk={handleEnterpriseSubmit}
        onCancel={() => setEnterpriseModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="enterpriseId"
                label="企业ID"
                rules={[{ required: true, message: '请输入企业ID' }]}
              >
                <Input placeholder="输入企业ID" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="enterpriseName"
                label="企业名称"
                rules={[{ required: true, message: '请输入企业名称' }]}
              >
                <Input placeholder="输入企业名称" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="industry"
                label="行业"
                rules={[{ required: true, message: '请选择行业' }]}
              >
                <Select placeholder="选择行业">
                  <Option value="数字营销">数字营销</Option>
                  <Option value="广告传媒">广告传媒</Option>
                  <Option value="电子商务">电子商务</Option>
                  <Option value="教育培训">教育培训</Option>
                  <Option value="其他">其他</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="scale"
                label="企业规模"
                rules={[{ required: true, message: '请选择企业规模' }]}
              >
                <Select placeholder="选择企业规模">
                  <Option value="1-10人">1-10人</Option>
                  <Option value="10-50人">10-50人</Option>
                  <Option value="50-100人">50-100人</Option>
                  <Option value="100-500人">100-500人</Option>
                  <Option value="500-1000人">500-1000人</Option>
                  <Option value="1000人以上">1000人以上</Option>
                </Select>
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
                  <Option value="inactive">停用</Option>
                  <Option value="pending">待审核</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="contactPerson"
                label="联系人"
                rules={[{ required: true, message: '请输入联系人' }]}
              >
                <Input placeholder="输入联系人姓名" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="contactPhone"
                label="联系电话"
                rules={[{ required: true, message: '请输入联系电话' }]}
              >
                <Input placeholder="输入联系电话" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="contactEmail"
                label="联系邮箱"
                rules={[{ required: true, message: '请输入联系邮箱' }]}
              >
                <Input placeholder="输入联系邮箱" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="address"
            label="地址"
            rules={[{ required: true, message: '请输入地址' }]}
          >
            <TextArea rows={2} placeholder="输入企业地址" />
          </Form.Item>
        </Form>
      </Modal>

      {/* 联系人模态框 */}
      <Modal
        title="联系人管理"
        visible={contactModalVisible}
        onCancel={() => setContactModalVisible(false)}
        footer={null}
        width={1000}
      >
        {selectedEnterprise && (
          <div>
            <Alert
              message={`${selectedEnterprise.enterpriseName} - 联系人管理`}
              description="管理该企业的所有联系人信息，包括主要联系人、部门负责人等。"
              type="info"
              showIcon
              style={{ marginBottom: '16px' }}
            />
            
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Card title="新增/编辑联系人" size="small">
                  <Form form={contactForm} layout="vertical">
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          name="name"
                          label="姓名"
                          rules={[{ required: true, message: '请输入姓名' }]}
                        >
                          <Input placeholder="输入姓名" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          name="position"
                          label="职位"
                          rules={[{ required: true, message: '请输入职位' }]}
                        >
                          <Input placeholder="输入职位" />
                        </Form.Item>
                      </Col>
                    </Row>
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          name="phone"
                          label="联系电话"
                          rules={[{ required: true, message: '请输入联系电话' }]}
                        >
                          <Input placeholder="输入联系电话" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          name="email"
                          label="邮箱"
                          rules={[{ required: true, message: '请输入邮箱' }]}
                        >
                          <Input placeholder="输入邮箱" />
                        </Form.Item>
                      </Col>
                    </Row>
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          name="department"
                          label="部门"
                          rules={[{ required: true, message: '请输入部门' }]}
                        >
                          <Input placeholder="输入部门" />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          name="isPrimary"
                          label="主要联系人"
                          valuePropName="checked"
                        >
                          <Switch />
                        </Form.Item>
                      </Col>
                    </Row>
                    <Form.Item>
                      <Button type="primary" onClick={handleContactSubmit}>
                        保存联系人
                      </Button>
                    </Form.Item>
                  </Form>
                </Card>
              </Col>
              <Col span={12}>
                <Card title="联系人列表" size="small">
                  <List
                    dataSource={contactData}
                    renderItem={(item) => (
                      <List.Item>
                        <List.Item.Meta
                          avatar={<Avatar icon={<UserOutlined />} />}
                          title={
                            <Space>
                              {item.name}
                              {item.isPrimary && <Tag color="green" size="small">主要</Tag>}
                            </Space>
                          }
                          description={
                            <div>
                              <div>{item.position} - {item.department}</div>
                              <div>{item.phone} | {item.email}</div>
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
          </div>
        )}
      </Modal>
    </div>
  );
};

export default EnterpriseManagement;
