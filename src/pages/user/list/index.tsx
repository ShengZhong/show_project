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
  Card
} from 'antd';
import { PlusOutlined, DownloadOutlined, SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import moment from 'moment';

const { Search } = Input;
const { Option } = Select;

interface UserData {
  id: string;
  vlid: string;
  email: string;
  contact: string;
  phone: string;
  source: string;
  financialInfo: string;
  contractInfo: {
    company: string;
    companyId: string;
    sales: string;
    salesEmail: string;
  };
  personnelInfo: {
    sales: string;
    salesEmail: string;
    ae: string;
    aeEmail: string;
  };
}

const UserList: React.FC = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchVisible, setSearchVisible] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState<'add' | 'edit' | 'detail'>('add');
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);
  const [form] = Form.useForm();

  // 模拟数据
  const mockUsers: UserData[] = [
    {
      id: '1',
      vlid: '11662',
      email: '18057738851@163.com',
      contact: '胡桉翔',
      phone: '180*****851',
      source: '自助注册',
      financialInfo: '未知',
      contractInfo: {
        company: 'CÔNG TY CÔ PHẦN A1Z BV',
        companyId: '26930',
        sales: 'Nguyen Nhu',
        salesEmail: 'nhu.nguyen@bluefocus.com'
      },
      personnelInfo: {
        sales: 'Nguyen Nhu',
        salesEmail: 'nhu.nguyen@bluefocus.com',
        ae: 'Nguyen Tuyen',
        aeEmail: 'tuyen.i@bluefocus.com'
      }
    },
    {
      id: '2',
      vlid: '11661',
      email: 'tuan.le@firstcom.vn',
      contact: 'Tuấn',
      phone: '158*****532',
      source: '内部开通',
      financialInfo: '钱包',
      contractInfo: {
        company: 'Leme Network Limited BMP',
        companyId: '26928',
        sales: 'Nguyen Nhu',
        salesEmail: 'nhu.nguyen@bluefocus.com'
      },
      personnelInfo: {
        sales: 'Nguyen Nhu',
        salesEmail: 'nhu.nguyen@bluefocus.com',
        ae: 'Nguyen Tuyen',
        aeEmail: 'tuyen.i@bluefocus.com'
      }
    }
  ];

  useEffect(() => {
    setUsers(mockUsers);
  }, []);

  const columns: ColumnsType<UserData> = [
    {
      title: 'VLID',
      dataIndex: 'vlid',
      key: 'vlid',
      width: 100,
    },
    {
      title: '注册邮箱',
      dataIndex: 'email',
      key: 'email',
      width: 200,
    },
    {
      title: '联系人',
      dataIndex: 'contact',
      key: 'contact',
      width: 120,
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      key: 'phone',
      width: 150,
    },
    {
      title: '客户来源',
      dataIndex: 'source',
      key: 'source',
      width: 120,
      render: (source: string) => (
        <Tag color={source === '自助注册' ? 'blue' : 'green'}>
          {source}
        </Tag>
      ),
    },
    {
      title: '财务信息',
      dataIndex: 'financialInfo',
      key: 'financialInfo',
      width: 120,
    },
    {
      title: '签约信息',
      dataIndex: 'contractInfo',
      key: 'contractInfo',
      width: 300,
      render: (contractInfo: UserData['contractInfo']) => (
        <div>
          <div>
            <Tag color="blue">BV</Tag>
            ({contractInfo.companyId}) {contractInfo.company}
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            签约销售: {contractInfo.sales} {contractInfo.salesEmail}
          </div>
        </div>
      ),
    },
    {
      title: '人员信息',
      dataIndex: 'personnelInfo',
      key: 'personnelInfo',
      width: 300,
      render: (personnelInfo: UserData['personnelInfo']) => (
        <div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            负责销售: {personnelInfo.sales} {personnelInfo.salesEmail}
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            负责AE: {personnelInfo.ae} {personnelInfo.aeEmail}
          </div>
        </div>
      ),
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      render: (_, record) => (
        <Space size="small">
          <Button 
            type="link" 
            size="small"
            onClick={() => handleDetail(record)}
          >
            详情
          </Button>
          {record.source === '自助注册' && (
            <Button 
              type="link" 
              size="small"
              onClick={() => handleClaim(record)}
            >
              认领
            </Button>
          )}
          {record.source === '内部开通' && (
            <Button 
              type="link" 
              size="small"
              onClick={() => handleManage(record)}
            >
              管理
            </Button>
          )}
          <Button 
            type="link" 
            size="small"
            danger
            onClick={() => handleFreeze(record)}
          >
            冻结
          </Button>
        </Space>
      ),
    },
  ];

  const handleDetail = (user: UserData) => {
    setCurrentUser(user);
    setModalType('detail');
    setModalVisible(true);
  };

  const handleClaim = (user: UserData) => {
    message.success(`已认领用户 ${user.vlid}`);
  };

  const handleManage = (user: UserData) => {
    setCurrentUser(user);
    setModalType('edit');
    setModalVisible(true);
  };

  const handleFreeze = (user: UserData) => {
    Modal.confirm({
      title: '确认冻结',
      content: `确定要冻结用户 ${user.vlid} 吗？`,
      onOk: () => {
        message.success(`用户 ${user.vlid} 已被冻结`);
      },
    });
  };

  const handleAdd = () => {
    setCurrentUser(null);
    setModalType('add');
    setModalVisible(true);
    form.resetFields();
  };

  const handleExport = () => {
    message.success('数据导出功能开发中...');
  };

  const handleSearch = (values: any) => {
    console.log('搜索条件:', values);
    message.success('搜索功能开发中...');
  };

  const handleModalOk = () => {
    form.validateFields().then((values) => {
      if (modalType === 'add') {
        const newUser: UserData = {
          id: Date.now().toString(),
          vlid: values.vlid,
          email: values.email,
          contact: values.contact,
          phone: values.phone,
          source: values.source,
          financialInfo: values.financialInfo,
          contractInfo: {
            company: values.company || '',
            companyId: values.companyId || '',
            sales: values.sales || '',
            salesEmail: values.salesEmail || ''
          },
          personnelInfo: {
            sales: values.sales || '',
            salesEmail: values.salesEmail || '',
            ae: values.ae || '',
            aeEmail: values.aeEmail || ''
          }
        };
        setUsers([newUser, ...users]);
        message.success('添加成功');
      } else if (modalType === 'edit') {
        message.success('编辑成功');
      }
      setModalVisible(false);
    });
  };

  const renderModalContent = () => {
    if (modalType === 'detail') {
      return (
        <div>
          <p><strong>VLID:</strong> {currentUser?.vlid}</p>
          <p><strong>注册邮箱:</strong> {currentUser?.email}</p>
          <p><strong>联系人:</strong> {currentUser?.contact}</p>
          <p><strong>手机号:</strong> {currentUser?.phone}</p>
          <p><strong>客户来源:</strong> {currentUser?.source}</p>
          <p><strong>财务信息:</strong> {currentUser?.financialInfo}</p>
        </div>
      );
    }

    return (
      <Form form={form} layout="vertical">
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="vlid" label="VLID" rules={[{ required: true }]}>
              <Input placeholder="请输入VLID" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="email" label="注册邮箱" rules={[{ required: true, type: 'email' }]}>
              <Input placeholder="请输入邮箱" />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="contact" label="联系人" rules={[{ required: true }]}>
              <Input placeholder="请输入联系人" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="phone" label="手机号" rules={[{ required: true }]}>
              <Input placeholder="请输入手机号" />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item name="source" label="客户来源" rules={[{ required: true }]}>
              <Select placeholder="请选择客户来源">
                <Option value="自助注册">自助注册</Option>
                <Option value="内部开通">内部开通</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="financialInfo" label="财务信息">
              <Select placeholder="请选择财务信息">
                <Option value="未知">未知</Option>
                <Option value="钱包">钱包</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    );
  };

  return (
    <div>
      <Card title="用户列表" style={{ marginBottom: 16 }}>
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col span={6}>
            <Input 
              placeholder="支持批量,回车分隔" 
              addonBefore="VLID"
            />
          </Col>
          <Col span={6}>
            <Input 
              placeholder="搜索选中" 
              addonBefore="签约信息"
            />
          </Col>
          <Col span={12}>
            <Space>
              <Button 
                type="text" 
                onClick={() => setSearchVisible(!searchVisible)}
              >
                {searchVisible ? '收起' : '展开'}
              </Button>
              <Button icon={<ReloadOutlined />}>重置</Button>
              <Button type="primary" icon={<SearchOutlined />}>查询</Button>
            </Space>
          </Col>
        </Row>
        
        <Row justify="end" style={{ marginBottom: 16 }}>
          <Space>
            <Button 
              type="primary" 
              icon={<PlusOutlined />}
              onClick={handleAdd}
            >
              添加账号
            </Button>
            <Button 
              type="primary" 
              icon={<DownloadOutlined />}
              onClick={handleExport}
            >
              数据导出
            </Button>
          </Space>
        </Row>
      </Card>

      <Table
        columns={columns}
        dataSource={users}
        rowKey="id"
        loading={loading}
        scroll={{ x: 1500 }}
        pagination={{
          total: users.length,
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条记录`,
        }}
      />

      <Modal
        title={modalType === 'add' ? '添加账号' : modalType === 'edit' ? '编辑账号' : '账号详情'}
        visible={modalVisible}
        onOk={handleModalOk}
        onCancel={() => setModalVisible(false)}
        width={modalType === 'detail' ? 600 : 800}
        okText={modalType === 'detail' ? '关闭' : '确定'}
        cancelText="取消"
      >
        {renderModalContent()}
      </Modal>
    </div>
  );
};

export default UserList;
