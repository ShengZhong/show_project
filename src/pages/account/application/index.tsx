import React, { useState } from 'react';
import { 
  Card, 
  Form, 
  Input, 
  Button, 
  Space, 
  Row, 
  Col, 
  Select, 
  DatePicker,
  Upload,
  Typography,
  Steps,
  message
} from 'antd';
import { 
  UploadOutlined,
  SaveOutlined,
  SendOutlined,
  ArrowLeftOutlined
} from '@ant-design/icons';
import { history } from 'umi';

const { Option } = Select;
const { Title, Text } = Typography;
const { Step } = Steps;
const { TextArea } = Input;

const AccountApplication: React.FC = () => {
  const [form] = Form.useForm();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const steps = [
    {
      title: '基本信息',
      description: '填写开户主体信息'
    },
    {
      title: '平台选择',
      description: '选择开户平台'
    },
    {
      title: '资质上传',
      description: '上传相关资质文件'
    },
    {
      title: '确认提交',
      description: '确认信息并提交'
    }
  ];

  const handleNext = () => {
    form.validateFields().then(() => {
      setCurrentStep(currentStep + 1);
    });
  };

  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      setLoading(true);
      // 模拟提交
      setTimeout(() => {
        message.success('开户申请提交成功！');
        setLoading(false);
        history.push('/account/records');
      }, 2000);
    });
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Row gutter={[24, 16]}>
            <Col span={12}>
              <Form.Item
                name="companyName"
                label="公司名称"
                rules={[{ required: true, message: '请输入公司名称' }]}
              >
                <Input placeholder="请输入公司全称" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="creditCode"
                label="统一社会信用代码"
                rules={[{ required: true, message: '请输入统一社会信用代码' }]}
              >
                <Input placeholder="请输入18位信用代码" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="legalPerson"
                label="法定代表人"
                rules={[{ required: true, message: '请输入法定代表人姓名' }]}
              >
                <Input placeholder="请输入法定代表人姓名" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="contactPhone"
                label="联系电话"
                rules={[{ required: true, message: '请输入联系电话' }]}
              >
                <Input placeholder="请输入联系电话" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="companyAddress"
                label="公司地址"
                rules={[{ required: true, message: '请输入公司地址' }]}
              >
                <TextArea rows={3} placeholder="请输入详细地址" />
              </Form.Item>
            </Col>
          </Row>
        );
      
      case 1:
        return (
          <Row gutter={[24, 16]}>
            <Col span={12}>
              <Form.Item
                name="platform"
                label="开户平台"
                rules={[{ required: true, message: '请选择开户平台' }]}
              >
                <Select placeholder="请选择开户平台">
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
                name="accountType"
                label="账户类型"
                rules={[{ required: true, message: '请选择账户类型' }]}
              >
                <Select placeholder="请选择账户类型">
                  <Option value="personal">个人账户</Option>
                  <Option value="business">企业账户</Option>
                  <Option value="agency">代理商账户</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="currency"
                label="结算币种"
                rules={[{ required: true, message: '请选择结算币种' }]}
              >
                <Select placeholder="请选择结算币种">
                  <Option value="CNY">人民币 (CNY)</Option>
                  <Option value="USD">美元 (USD)</Option>
                  <Option value="EUR">欧元 (EUR)</Option>
                  <Option value="HKD">港币 (HKD)</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="expectedAmount"
                label="预期投放金额"
                rules={[{ required: true, message: '请输入预期投放金额' }]}
              >
                <Input placeholder="请输入金额" addonAfter="万元" />
              </Form.Item>
            </Col>
          </Row>
        );
      
      case 2:
        return (
          <Row gutter={[24, 16]}>
            <Col span={24}>
              <Form.Item
                name="businessLicense"
                label="营业执照"
                rules={[{ required: true, message: '请上传营业执照' }]}
              >
                <Upload
                  name="file"
                  action="/api/upload"
                  listType="picture"
                  maxCount={1}
                >
                  <Button icon={<UploadOutlined />}>上传营业执照</Button>
                </Upload>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="idCard"
                label="身份证件"
                rules={[{ required: true, message: '请上传身份证件' }]}
              >
                <Upload
                  name="file"
                  action="/api/upload"
                  listType="picture"
                  maxCount={2}
                >
                  <Button icon={<UploadOutlined />}>上传身份证正反面</Button>
                </Upload>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="otherDocuments"
                label="其他资质文件"
              >
                <Upload
                  name="file"
                  action="/api/upload"
                  listType="text"
                  multiple
                >
                  <Button icon={<UploadOutlined />}>上传其他文件</Button>
                </Upload>
              </Form.Item>
            </Col>
          </Row>
        );
      
      case 3:
        return (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <Title level={4}>请确认以下信息</Title>
            <div style={{ 
              background: '#f5f5f5', 
              padding: '24px', 
              borderRadius: '8px',
              margin: '24px 0',
              textAlign: 'left'
            }}>
              <Text>请仔细核对所有信息，确认无误后点击提交。</Text>
            </div>
            <Button 
              type="primary" 
              size="large" 
              icon={<SendOutlined />}
              onClick={handleSubmit}
              loading={loading}
            >
              提交申请
            </Button>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      <Card 
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Button 
              type="text" 
              icon={<ArrowLeftOutlined />} 
              onClick={() => history.goBack()}
            />
            <Title level={4} style={{ margin: 0 }}>开户申请</Title>
          </div>
        }
        style={{ borderRadius: '12px' }}
      >
        {/* 步骤条 */}
        <Steps 
          current={currentStep} 
          items={steps}
          style={{ marginBottom: '32px' }}
        />

        {/* 表单内容 */}
        <Form
          form={form}
          layout="vertical"
          style={{ maxWidth: '800px', margin: '0 auto' }}
        >
          {renderStepContent()}
        </Form>

        {/* 操作按钮 */}
        {currentStep < 3 && (
          <div style={{ 
            textAlign: 'center', 
            marginTop: '32px',
            paddingTop: '24px',
            borderTop: '1px solid #f0f0f0'
          }}>
            <Space size="large">
              {currentStep > 0 && (
                <Button onClick={handlePrev}>
                  上一步
                </Button>
              )}
              <Button 
                type="primary" 
                onClick={handleNext}
                icon={currentStep === 2 ? <SaveOutlined /> : undefined}
              >
                {currentStep === 2 ? '保存草稿' : '下一步'}
              </Button>
            </Space>
          </div>
        )}
      </Card>
    </div>
  );
};

export default AccountApplication;
