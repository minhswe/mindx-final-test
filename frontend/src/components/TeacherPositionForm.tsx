import React from "react";
import { Form, Input, Button, message, Switch } from "antd";
import { createPosition } from "../api/teacherPositionApi";

const PositionForm: React.FC<{ onSuccess: () => void }> = ({ onSuccess }) => {
  const [form] = Form.useForm();

  const onFinish = async (values: {
    code: string;
    name: string;
    des?: string;
    isActive: boolean;
  }) => {
    try {
      await createPosition(values);
      message.success("Tạo vị trí công tác thành công");
      form.resetFields();
      onSuccess();
    } catch (error: any) {
      message.error(error.message || "Lỗi khi tạo vị trí công tác");
    }
  };

  return (
    <Form
      form={form}
      onFinish={onFinish}
      layout="vertical"
      initialValues={{ isActive: true }}
    >
      <Form.Item
        name="code"
        label="Mã vị trí"
        rules={[{ required: true, message: "Vui lòng nhập mã!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="name"
        label="Tên vị trí"
        rules={[{ required: true, message: "Vui lòng nhập tên!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item name="des" label="Mô tả">
        <Input.TextArea rows={3} />
      </Form.Item>

      <Form.Item
        name="isActive"
        label="Trạng thái hoạt động"
        valuePropName="checked"
      >
        <Switch
          checkedChildren="Hoạt động"
          unCheckedChildren="Không hoạt động"
        />
      </Form.Item>

      <Button type="primary" htmlType="submit">
        Tạo mới
      </Button>
    </Form>
  );
};

export default PositionForm;
