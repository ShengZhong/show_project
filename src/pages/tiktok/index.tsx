import React, { useState, useEffect } from 'react';
import { 
  Table, 
  Input, 
  Button, 
  Space, 
  Tag, 
  Modal, 
  Form, 
  Select, 
  message,
  Row,
  Col,
  Card,
  Checkbox,
  Upload,
  Tooltip,
  Alert
} from 'antd';
import { 
  PlusOutlined, 
  DownloadOutlined, 
  SearchOutlined, 
  ReloadOutlined,
  EyeOutlined,
  UploadOutlined
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { UploadProps } from 'antd';

const { Option } = Select;
const { TextArea } = Input;

interface TikTokAccount {
  id: string;
  applicationId: string;
  media: string;
  currency: string;
  accountCount: number;
  timezone: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  contractInfo: string;
  accountSubject: string;
  industryType: string;
  accountType: string;
  placementLink: string;
  settlementMethod: string;
  creditCode: string;
  registrationPlace: string;
  businessLicense: string;
  createTime: string;
}

interface AccountApplicationForm {
  contractInfo: string;
  accountSubject: string;
  industryType: string;
  accountType: string;
  accountCount: number;
  timezone: string;
  placementLink: string;
  settlementMethod: string;
  creditCode: string;
  registrationPlace: string;
  businessLicense: any[];
}

const TikTokAccount: React.FC = () => {
  const [accounts, setAccounts] = useState<TikTokAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [form] = Form.useForm();

  // 模拟数据
  const mockAccounts: TikTokAccount[] = [
    {
      id: '1',
      applicationId: 'C31077',
      media: 'TikTok',
      currency: 'USD',
      accountCount: 6,
      timezone: '(UTC-08:00)',
      status: 'pending',
      contractInfo: 'Contract A',
      accountSubject: 'Company A',
      industryType: 'E-commerce',
      accountType: '竞价',
      placementLink: 'https://example.com',
      settlementMethod: '月结',
      creditCode: '123456789012345678',
      registrationPlace: '中国',
      businessLicense: 'license1.jpg',
      createTime: '2024-01-15 14:30:00'
    },
    {
      id: '2',
      applicationId: 'C31076',
      media: 'TikTok',
      currency: 'USD',
      accountCount: 5,
      timezone: '(UTC+08:00)',
      status: 'completed',
      contractInfo: 'Contract B',
      accountSubject: 'Company B',
      industryType: 'Education',
      accountType: '品牌',
      placementLink: 'https://example2.com',
      settlementMethod: '预付费',
      creditCode: '987654321098765432',
      registrationPlace: '美国',
      businessLicense: 'license2.jpg',
      createTime: '2024-01-15 13:45:00'
    },
    {
      id: '3',
      applicationId: 'C31075',
      media: 'TikTok',
      currency: 'USD',
      accountCount: 1,
      timezone: '(UTC-05:00)',
      status: 'rejected',
      contractInfo: 'Contract C',
      accountSubject: 'Company C',
      industryType: 'Finance',
      accountType: '竞价',
      placementLink: 'https://example3.com',
      settlementMethod: '月结',
      creditCode: '111111111111111111',
      registrationPlace: '英国',
      businessLicense: 'license3.jpg',
      createTime: '2024-01-15 12:20:00'
    },
    {
      id: '4',
      applicationId: 'C31074',
      media: 'TikTok',
      currency: 'USD',
      accountCount: 5,
      timezone: '(UTC+08:00)',
      status: 'pending',
      contractInfo: 'Contract D',
      accountSubject: 'Company D',
      industryType: 'Gaming',
      accountType: '竞价',
      placementLink: 'https://example4.com',
      settlementMethod: '月结',
      creditCode: '222222222222222222',
      registrationPlace: '中国',
      businessLicense: 'license4.jpg',
      createTime: '2024-01-15 11:15:00'
    },
    {
      id: '5',
      applicationId: 'C31073',
      media: 'TikTok',
      currency: 'USD',
      accountCount: 5,
      timezone: '(UTC-08:00)',
      status: 'completed',
      contractInfo: 'Contract E',
      accountSubject: 'Company E',
      industryType: 'Travel',
      accountType: '品牌',
      placementLink: 'https://example5.com',
      settlementMethod: '预付费',
      creditCode: '333333333333333333',
      registrationPlace: '新加坡',
      businessLicense: 'license5.jpg',
      createTime: '2024-01-15 10:30:00'
    },
    {
      id: '6',
      applicationId: 'C31072',
      media: 'TikTok',
      currency: 'USD',
      accountCount: 1,
      timezone: '(UTC+00:00)',
      status: 'pending',
      contractInfo: 'Contract F',
      accountSubject: 'Company F',
      industryType: 'E-commerce',
      accountType: '竞价',
      placementLink: 'https://example6.com',
      settlementMethod: '月结',
      creditCode: '444444444444444444',
      registrationPlace: '香港',
      businessLicense: 'license6.jpg',
      createTime: '2024-01-15 09:45:00'
    },
    {
      id: '7',
      applicationId: 'C31071',
      media: 'TikTok',
      currency: 'USD',
      accountCount: 10,
      timezone: '(UTC+08:00)',
      status: 'pending',
      contractInfo: 'Contract G',
      accountSubject: 'Company G',
      industryType: 'Education',
      accountType: '竞价',
      placementLink: 'https://example7.com',
      settlementMethod: '月结',
      creditCode: '555555555555555555',
      registrationPlace: '中国',
      businessLicense: 'license7.jpg',
      createTime: '2024-01-15 08:20:00'
    },
    {
      id: '8',
      applicationId: 'C30988',
      media: 'TikTok',
      currency: 'USD',
      accountCount: 1,
      timezone: '(UTC-05:00)',
      status: 'completed',
      contractInfo: 'Contract H',
      accountSubject: 'Company H',
      industryType: 'Finance',
      accountType: '品牌',
      placementLink: 'https://example8.com',
      settlementMethod: '预付费',
      creditCode: '666666666666666666',
      registrationPlace: '美国',
      businessLicense: 'license8.jpg',
      createTime: '2024-01-14 16:30:00'
    }
  ];

  useEffect(() => {
    setAccounts(mockAccounts);
  }, []);

  const columns: ColumnsType<TikTokAccount> = [
    {
      title: <Checkbox 
        checked={selectedRowKeys.length === accounts.length && accounts.length > 0}
        indeterminate={selectedRowKeys.length > 0 && selectedRowKeys.length < accounts.length}
        onChange={(e) => {
          if (e.target.checked) {
            setSelectedRowKeys(accounts.map(item => item.id));
          } else {
            setSelectedRowKeys([]);
          }
        }}
      />,
      dataIndex: 'checkbox',
      key: 'checkbox',
      width: 60,
      render: (_, record) => (
        <Checkbox 
          checked={selectedRowKeys.includes(record.id)}
          onChange={(e) => {
            if (e.target.checked) {
              setSelectedRowKeys([...selectedRowKeys, record.id]);
            } else {
              setSelectedRowKeys(selectedRowKeys.filter(key => key !== record.id));
            }
          }}
        />
      ),
    },
    {
      title: '申请ID',
      dataIndex: 'applicationId',
      key: 'applicationId',
      width: 120,
    },
    {
      title: '媒体',
      dataIndex: 'media',
      key: 'media',
      width: 100,
    },
    {
      title: '币种',
      dataIndex: 'currency',
      key: 'currency',
      width: 80,
    },
    {
      title: '开户数量',
      dataIndex: 'accountCount',
      key: 'accountCount',
      width: 100,
    },
    {
      title: '时区',
      dataIndex: 'timezone',
      key: 'timezone',
      width: 150,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: string) => {
        const statusConfig = {
          pending: { color: 'blue', text: '待审核' },
          approved: { color: 'green', text: '已下户' },
          rejected: { color: 'red', text: '审核不通过' },
          completed: { color: 'green', text: '已完成' }
        };
        const config = statusConfig[status as keyof typeof statusConfig];
        return <Tag color={config.color}>{config.text}</Tag>;
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 100,
      render: (_, record) => (
        <Tooltip title="查看详情">
          <Button 
            type="text" 
            icon={<EyeOutlined />}
            onClick={() => handleViewDetail(record)}
          />
        </Tooltip>
      ),
    },
  ];

  const handleViewDetail = (account: TikTokAccount) => {
    Modal.info({
      title: '开户申请详情',
      width: 800,
      content: (
        <div>
          <Row gutter={16}>
            <Col span={12}>
              <p><strong>申请ID:</strong> {account.applicationId}</p>
              <p><strong>媒体:</strong> {account.media}</p>
              <p><strong>币种:</strong> {account.currency}</p>
              <p><strong>开户数量:</strong> {account.accountCount}</p>
            </Col>
            <Col span={12}>
              <p><strong>时区:</strong> {account.timezone}</p>
              <p><strong>状态:</strong> {account.status}</p>
              <p><strong>签约信息:</strong> {account.contractInfo}</p>
              <p><strong>开户主体:</strong> {account.accountSubject}</p>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={24}>
              <p><strong>行业类型:</strong> {account.industryType}</p>
              <p><strong>账号类型:</strong> {account.accountType}</p>
              <p><strong>投放链接:</strong> {account.placementLink}</p>
              <p><strong>结算方式:</strong> {account.settlementMethod}</p>
            </Col>
          </Row>
        </div>
      ),
    });
  };

  const handleAddApplication = () => {
    setModalVisible(true);
    form.resetFields();
  };

  const handleExport = () => {
    message.success('导出功能开发中...');
  };

  const handleManualPush = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要推送的申请');
      return;
    }
    message.success(`已手动推送 ${selectedRowKeys.length} 个申请`);
  };

  const handleBatchRemark = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要备注的申请');
      return;
    }
    message.success(`已为 ${selectedRowKeys.length} 个申请添加备注`);
  };

  const handleBatchReject = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请先选择要驳回的申请');
      return;
    }
    Modal.confirm({
      title: '确认驳回',
      content: `确定要驳回选中的 ${selectedRowKeys.length} 个申请吗？`,
      onOk: () => {
        message.success(`已驳回 ${selectedRowKeys.length} 个申请`);
        setSelectedRowKeys([]);
      },
    });
  };

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      const newAccount: TikTokAccount = {
        id: Date.now().toString(),
        applicationId: `C${Math.floor(Math.random() * 100000)}`,
        media: 'TikTok',
        currency: 'USD',
        accountCount: values.accountCount,
        timezone: values.timezone,
        status: 'pending',
        contractInfo: values.contractInfo,
        accountSubject: values.accountSubject,
        industryType: values.industryType,
        accountType: values.accountType,
        placementLink: values.placementLink,
        settlementMethod: values.settlementMethod,
        creditCode: values.creditCode,
        registrationPlace: values.registrationPlace,
        businessLicense: values.businessLicense?.[0]?.name || '',
        createTime: new Date().toLocaleString()
      };
      
      setAccounts([newAccount, ...accounts]);
      message.success('开户申请提交成功');
      setModalVisible(false);
    });
  };

  const uploadProps: UploadProps = {
    name: 'file',
    action: '/api/upload',
    headers: {
      authorization: 'authorization-text',
    },
    onChange(info) {
      if (info.file.status === 'done') {
        message.success(`${info.file.name} 文件上传成功`);
      } else if (info.file.status === 'error') {
        message.error(`${info.file.name} 文件上传失败`);
      }
    },
  };

  return (
    <div>
      <Card title="TikTok全量开户" style={{ marginBottom: 16 }}>
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col span={6}>
            <Input 
              placeholder="请输入进行选择" 
              addonBefore="申请ID"
            />
          </Col>
          <Col span={18}>
            <Space>
              <Button type="text">展开</Button>
              <Button icon={<ReloadOutlined />}>重置</Button>
              <Button type="primary" icon={<SearchOutlined />}>查询</Button>
            </Space>
          </Col>
        </Row>
        
        <Row justify="space-between" style={{ marginBottom: 16 }}>
          <Space>
            <Button 
              type="primary" 
              icon={<DownloadOutlined />}
              onClick={handleExport}
            >
              导出列表
            </Button>
            <Button 
              type="primary" 
              icon={<PlusOutlined />}
              onClick={handleAddApplication}
            >
              发起开户申请
            </Button>
          </Space>
        </Row>

        {selectedRowKeys.length > 0 && (
          <Row style={{ marginBottom: 16 }}>
            <Col span={24}>
              <Space>
                <span>已选 {selectedRowKeys.length} 项</span>
                <Button onClick={handleManualPush}>手动推送</Button>
                <Button onClick={handleBatchRemark}>批量备注</Button>
                <Button danger onClick={handleBatchReject}>批量驳回</Button>
              </Space>
            </Col>
          </Row>
        )}
      </Card>

      <Table
        columns={columns}
        dataSource={accounts}
        rowKey="id"
        loading={loading}
        scroll={{ x: 1200 }}
        pagination={{
          total: accounts.length,
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条记录`,
        }}
      />

      <Modal
        title="申请开户"
        visible={modalVisible}
        onOk={handleModalOk}
        onCancel={() => setModalVisible(false)}
        width={800}
        okText="提交申请"
        cancelText="取消"
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item 
                name="contractInfo" 
                label="签约信息" 
                rules={[{ required: true, message: '请输入签约信息' }]}
              >
                <Input placeholder="请输入签约信息" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item 
                name="accountSubject" 
                label="开户主体" 
                rules={[{ required: true, message: '请输入开户主体' }]}
              >
                <Input placeholder="请输入开户主体" />
              </Form.Item>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item 
                name="industryType" 
                label="行业类型" 
                rules={[{ required: true, message: '请选择行业类型' }]}
              >
                <Select placeholder="请选择行业类型">
                  <Option value="E-commerce">电商</Option>
                  <Option value="Education">教育</Option>
                  <Option value="Finance">金融</Option>
                  <Option value="Gaming">游戏</Option>
                  <Option value="Travel">旅游</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item 
                name="accountType" 
                label="账号类型" 
                rules={[{ required: true, message: '请选择账号类型' }]}
              >
                <Select placeholder="请选择账号类型">
                  <Option value="竞价">竞价</Option>
                  <Option value="品牌">品牌</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Alert
            message="品牌账户用于品牌合约广告下单使用，不可用于竞价效果广告投放既无法操作投放及充值"
            type="info"
            showIcon
            style={{ marginBottom: 16 }}
          />

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item 
                name="accountCount" 
                label="开户数量" 
                rules={[{ required: true, message: '请输入开户数量' }]}
              >
                <Input type="number" placeholder="请输入开户数量" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item 
                name="timezone" 
                label="时区" 
                rules={[{ required: true, message: '请选择时区' }]}
              >
                <Select placeholder="请选择时区">
                  <Option value="(UTC-08:00)">(UTC-08:00) 太平洋时间</Option>
                  <Option value="(UTC+08:00)">(UTC+08:00) 北京时间</Option>
                  <Option value="(UTC-05:00)">(UTC-05:00) 东部时间</Option>
                  <Option value="(UTC+00:00)">(UTC+00:00) 格林威治时间</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item 
                name="placementLink" 
                label="投放链接" 
                rules={[{ required: true, message: '请输入投放链接' }]}
              >
                <Input placeholder="请输入投放链接" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item 
                name="settlementMethod" 
                label="结算方式" 
                rules={[{ required: true, message: '请选择结算方式' }]}
              >
                <Select placeholder="请选择结算方式">
                  <Option value="月结">月结</Option>
                  <Option value="预付费">预付费</Option>
                  <Option value="后付费">后付费</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item 
                name="creditCode" 
                label="统一社会信用代码" 
                rules={[{ required: true, message: '请输入统一社会信用代码' }]}
              >
                <Input placeholder="请输入统一社会信用代码" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item 
                name="registrationPlace" 
                label="注册地" 
                rules={[{ required: true, message: '请选择注册地' }]}
              >
                <Select placeholder="请选择注册地">
                  <Option value="中国">中国</Option>
                  <Option value="美国">美国</Option>
                  <Option value="英国">英国</Option>
                  <Option value="新加坡">新加坡</Option>
                  <Option value="香港">香港</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item 
            name="businessLicense" 
            label="营业执照" 
            rules={[{ required: true, message: '请上传营业执照' }]}
          >
            <Upload {...uploadProps}>
              <Button icon={<UploadOutlined />}>单击或拖动图片到此区域以导入</Button>
            </Upload>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TikTokAccount;
