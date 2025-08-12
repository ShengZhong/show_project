import React, { useState } from 'react';
import { 
  Card, 
  Row, 
  Col, 
  Statistic, 
  Progress, 
  Table, 
  Button, 
  Space, 
  Modal, 
  Form, 
  Input, 
  Select, 
  InputNumber, 
  DatePicker, 
  Tag, 
  Typography,
  Divider,
  Alert,
  Tooltip
} from 'antd';
import { 
  PlusOutlined, 
  ReloadOutlined, 
  DownloadOutlined,
  EyeOutlined,
  EditOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;

interface QuotaData {
  key: string;
  platform: string;
  accountId: string;
  totalQuota: number;
  usedQuota: number;
  availableQuota: number;
  status: 'active' | 'suspended' | 'pending';
  lastUpdated: string;
  manager: string;
}

const QuotaManagement: React.FC = () => {
  const [quotaModalVisible, setQuotaModalVisible] = useState(false);
  const [adjustModalVisible, setAdjustModalVisible] = useState(false);
  const [selectedQuota, setSelectedQuota] = useState<QuotaData | null>(null);
  const [form] = Form.useForm();
  const [adjustForm] = Form.useForm();

  // 模拟数据
  const quotaData: QuotaData[] = [
    {
      key: '1',
      platform: 'Facebook',
      accountId: 'FB-001',
      totalQuota: 100000,
      usedQuota: 45000,
      availableQuota: 55000,
      status: 'active',
      lastUpdated: '2025-01-15',
      manager: '张三'
    },
    {
      key: '2',
      platform: 'Google',
      accountId: 'GG-001',
      totalQuota: 80000,
      usedQuota: 32000,
      availableQuota: 48000,
      status: 'active',
      lastUpdated: '2025-01-14',
      manager: '李四'
    },
    {
      key: '3',
      platform: 'TikTok',
      accountId: 'TT-001',
      totalQuota: 60000,
      usedQuota: 18000,
      availableQuota: 42000,
      status: 'active',
      lastUpdated: '2025-01-13',
      manager: '王五'
    },
    {
      key: '4',
      platform: 'Microsoft',
      accountId: 'MS-001',
      totalQuota: 40000,
      usedQuota: 25000,
      availableQuota: 15000,
      status: 'suspended',
      lastUpdated: '2025-01-12',
      manager: '赵六'
    }
  ];

  const columns = [
    {
      title: '平台',
      dataIndex: 'platform',
      key: 'platform',
      render: (platform: string) => (
        <Tag color={getPlatformColor(platform)}>{platform}</Tag>
      )
    },
    {
      title: '账户ID',
      dataIndex: 'accountId',
      key: 'accountId',
    },
    {
      title: '总额度',
      dataIndex: 'totalQuota',
      key: 'totalQuota',
      render: (value: number) => `$${value.toLocaleString()}`
    },
    {
      title: '已用额度',
      dataIndex: 'usedQuota',
      key: 'usedQuota',
      render: (value: number) => `$${value.toLocaleString()}`
    },
    {
      title: '可用额度',
      dataIndex: 'availableQuota',
      key: 'availableQuota',
      render: (value: number) => `$${value.toLocaleString()}`
    },
    {
      title: '使用率',
      key: 'usageRate',
      render: (record: QuotaData) => {
        const rate = (record.usedQuota / record.totalQuota) * 100;
        return (
          <Progress 
            percent={Math.round(rate)} 
            size="small" 
            status={rate > 80 ? 'exception' : rate > 60 ? 'active' : 'normal'}
          />
        );
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const statusConfig = {
          active: { color: 'green', text: '正常' },
          suspended: { color: 'red', text: '暂停' },
          pending: { color: 'orange', text: '待审核' }
        };
        const config = statusConfig[status as keyof typeof statusConfig];
        return <Tag color={config.color}>{config.text}</Tag>;
      }
    },
    {
      title: '最后更新',
      dataIndex: 'lastUpdated',
      key: 'lastUpdated',
    },
    {
      title: '负责人',
      dataIndex: 'manager',
      key: 'manager',
    },
    {
      title: '操作',
      key: 'action',
      render: (record: QuotaData) => (
        <Space size="middle">
          <Tooltip title="查看详情">
            <Button type="link" icon={<EyeOutlined />} size="small" />
          </Tooltip>
          <Tooltip title="调整额度">
            <Button 
              type="link" 
              icon={<EditOutlined />} 
              size="small"
              onClick={() => handleAdjustQuota(record)}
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

  const handleAdjustQuota = (record: QuotaData) => {
    setSelectedQuota(record);
    adjustForm.setFieldsValue({
      platform: record.platform,
      accountId: record.accountId,
      currentQuota: record.totalQuota,
      newQuota: record.totalQuota,
      reason: ''
    });
    setAdjustModalVisible(true);
  };

  const handleAdjustSubmit = () => {
    adjustForm.validateFields().then(values => {
      console.log('调整额度:', values);
      setAdjustModalVisible(false);
      adjustForm.resetFields();
      // 这里应该调用API更新数据
    });
  };

  const handleNewQuota = () => {
    form.resetFields();
    setQuotaModalVisible(true);
  };

  const handleNewQuotaSubmit = () => {
    form.validateFields().then(values => {
      console.log('新增额度:', values);
      setQuotaModalVisible(false);
      form.resetFields();
      // 这里应该调用API创建数据
    });
  };

  // 统计数据
  const totalQuota = quotaData.reduce((sum, item) => sum + item.totalQuota, 0);
  const totalUsed = quotaData.reduce((sum, item) => sum + item.usedQuota, 0);
  const totalAvailable = quotaData.reduce((sum, item) => sum + item.availableQuota, 0);
  const usageRate = (totalUsed / totalQuota) * 100;

  return (
    <div style={{ padding: '24px' }}>
      <Title level={2}>额度管理</Title>
      
      {/* 统计卡片 */}
      <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <Statistic
              title="总额度"
              value={totalQuota}
              precision={0}
              valueStyle={{ color: '#1890ff' }}
              suffix="USD"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <Statistic
              title="已用额度"
              value={totalUsed}
              precision={0}
              valueStyle={{ color: '#52c41a' }}
              suffix="USD"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <Statistic
              title="可用额度"
              value={totalAvailable}
              precision={0}
              valueStyle={{ color: '#faad14' }}
              suffix="USD"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card style={{ borderRadius: '12px' }}>
            <Statistic
              title="使用率"
              value={usageRate}
              precision={1}
              valueStyle={{ color: usageRate > 80 ? '#ff4d4f' : '#1890ff' }}
              suffix="%"
            />
          </Card>
        </Col>
      </Row>

      {/* 使用率图表 */}
      <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
        <Col span={24}>
          <Card title="整体使用率" style={{ borderRadius: '12px' }}>
            <div style={{ padding: '20px 0' }}>
              <Progress
                percent={Math.round(usageRate)}
                strokeColor={usageRate > 80 ? '#ff4d4f' : usageRate > 60 ? '#faad14' : '#52c41a'}
                strokeWidth={20}
                format={(percent) => `${percent}%`}
              />
              <div style={{ marginTop: '16px', textAlign: 'center' }}>
                <Text type="secondary">
                  已使用 ${totalUsed.toLocaleString()} / 总额度 ${totalQuota.toLocaleString()}
                </Text>
              </div>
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
              onClick={handleNewQuota}
            >
              新增额度
            </Button>
            <Button icon={<ReloadOutlined />}>
              刷新数据
            </Button>
            <Button icon={<DownloadOutlined />}>
              导出报表
            </Button>
          </Space>
        </Col>
      </Row>

      {/* 额度列表 */}
      <Card title="额度列表" style={{ borderRadius: '12px' }}>
        <Table
          columns={columns}
          dataSource={quotaData}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `第 ${range[0]}-${range[1]} 条，共 ${total} 条`
          }}
          scroll={{ x: 1200 }}
        />
      </Card>

      {/* 新增额度模态框 */}
      <Modal
        title="新增额度"
        visible={quotaModalVisible}
        onOk={handleNewQuotaSubmit}
        onCancel={() => setQuotaModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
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
            <Col span={12}>
              <Form.Item
                name="accountId"
                label="账户ID"
                rules={[{ required: true, message: '请输入账户ID' }]}
              >
                <Input placeholder="输入账户ID" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="quota"
                label="额度金额"
                rules={[{ required: true, message: '请输入额度金额' }]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  placeholder="输入额度金额"
                  min={0}
                  formatter={(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={(value) => value ? Number(value.replace(/\$\s?|(,*)/g, '')) : 0}
                />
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
            <Input.TextArea rows={3} placeholder="输入备注信息" />
          </Form.Item>
        </Form>
      </Modal>

      {/* 调整额度模态框 */}
      <Modal
        title="调整额度"
        visible={adjustModalVisible}
        onOk={handleAdjustSubmit}
        onCancel={() => setAdjustModalVisible(false)}
        width={600}
      >
        <Form form={adjustForm} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="platform"
                label="平台"
              >
                <Input disabled />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="accountId"
                label="账户ID"
              >
                <Input disabled />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="currentQuota"
                label="当前额度"
              >
                <InputNumber
                  style={{ width: '100%' }}
                  disabled
                  formatter={(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="newQuota"
                label="新额度"
                rules={[{ required: true, message: '请输入新额度' }]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  placeholder="输入新额度"
                  min={0}
                  formatter={(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={(value) => value ? Number(value.replace(/\$\s?|(,*)/g, '')) : 0}
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item
            name="reason"
            label="调整原因"
            rules={[{ required: true, message: '请输入调整原因' }]}
          >
            <Input.TextArea rows={3} placeholder="请输入调整额度的原因" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default QuotaManagement;
