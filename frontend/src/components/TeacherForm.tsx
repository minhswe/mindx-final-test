import React, { useState, useEffect } from "react";
import { Form, Input, Button, Select, message, DatePicker } from "antd";
import { createTeacher } from "../api/teacherApi";
import { getPositions } from "../api/teacherPositionApi";
import type { TeacherPosition, CreateTeacherPayload } from "../types";

const { Option } = Select;

const TeacherForm: React.FC<{ onSuccess: () => void }> = ({ onSuccess }) => {
  const [form] = Form.useForm();
  const [positions, setPositions] = useState<TeacherPosition[]>([]);

  useEffect(() => {
    const fetchPositions = async () => {
      try {
        const res = await getPositions();
        const pos = Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res)
          ? res
          : [];
        setPositions(pos);
      } catch (error) {
        message.error("Lỗi khi lấy danh sách vị trí công tác");
        setPositions([]); // fallback
      }
    };
    fetchPositions();
  }, []);

  const onFinish = async (values: any) => {
    try {
      // 1) Map teacherPositions từ code sang _id
      const teacherPositionIds = (values.teacherPositions || [])
        .map((code: string) => {
          const pos = positions.find((p) => p.code === code);
          return pos?._id;
        })
        .filter(Boolean); // loại bỏ undefined nếu code không tìm thấy

      // 2) Convert degrees.year sang number
      const degrees = (values.degrees || []).map((deg: any) => ({
        type: deg.type,
        school: deg.school,
        major: deg.major,
        year: deg.year ? Number(deg.year) : undefined,
        isGraduated: deg.isGraduated ?? true,
      }));

      // 3) Build payload đúng interface CreateTeacherPayload
      const payload: CreateTeacherPayload = {
        user: {
          name: values.name,
          email: values.email,
          phoneNumber: values.phoneNumber,
          address: values.address,
          role: values.role,
        },
        startDate: values.startDate
          ? values.startDate.toISOString()
          : undefined,
        endDate: values.endDate ? values.endDate.toISOString() : undefined,
        teacherPositions: teacherPositionIds,
        degrees,
        isActive: true,
      };

      // 4) Gọi API tạo teacher
      await createTeacher(payload);

      message.success("Tạo giáo viên thành công");
      form.resetFields();
      onSuccess();
    } catch (error: any) {
      message.error(error.message || "Lỗi khi tạo giáo viên");
    }
  };

  return (
    <Form form={form} onFinish={onFinish} layout="vertical">
      <Form.Item
        name="name"
        label="Tên"
        rules={[{ required: true, message: "Vui lòng nhập tên!" }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="email"
        label="Email"
        rules={[
          {
            required: true,
            type: "email",
            message: "Vui lòng nhập email hợp lệ!",
          },
        ]}
      >
        <Input />
      </Form.Item>

      <Form.Item name="phoneNumber" label="SĐT">
        <Input />
      </Form.Item>

      <Form.Item name="address" label="Địa chỉ">
        <Input />
      </Form.Item>

      {/* 👇 Thêm chọn Role */}
      <Form.Item
        name="role"
        label="Vai trò"
        rules={[{ required: true, message: "Vui lòng chọn vai trò!" }]}
      >
        <Select placeholder="Chọn vai trò">
          <Option value="TEACHER">Giáo viên</Option>
          <Option value="ADMIN">Quản trị</Option>
          <Option value="STUDENT">Học sinh</Option>
        </Select>
      </Form.Item>

      <Form.Item name="startDate" label="Ngày bắt đầu">
        <DatePicker format="DD/MM/YYYY" />
      </Form.Item>

      <Form.Item name="endDate" label="Ngày kết thúc">
        <DatePicker format="DD/MM/YYYY" />
      </Form.Item>

      <Form.Item name="teacherPositions" label="Vị trí công tác">
        <Select mode="multiple" placeholder="Chọn vị trí">
          {(positions ?? []).map((pos) => (
            <Option key={pos.code} value={pos.code}>
              {pos.name}
            </Option>
          ))}
        </Select>
      </Form.Item>

      <Form.List name="degrees">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name, ...restField }) => (
              <div
                key={key}
                style={{ display: "flex", gap: "10px", marginBottom: 8 }}
              >
                <Form.Item
                  {...restField}
                  name={[name, "type"]}
                  rules={[{ required: true, message: "Nhập loại bằng cấp!" }]}
                >
                  <Input placeholder="Loại bằng cấp" />
                </Form.Item>
                <Form.Item
                  {...restField}
                  name={[name, "school"]}
                  rules={[{ required: true, message: "Nhập trường!" }]}
                >
                  <Input placeholder="Trường" />
                </Form.Item>
                <Form.Item {...restField} name={[name, "major"]}>
                  <Input placeholder="Ngành học" />
                </Form.Item>
                <Form.Item {...restField} name={[name, "year"]}>
                  <Input placeholder="Năm tốt nghiệp" type="number" />
                </Form.Item>
                <Form.Item
                  {...restField}
                  name={[name, "isGraduated"]}
                  initialValue={true}
                >
                  <Select style={{ width: 120 }}>
                    <Option value={true}>Đã tốt nghiệp</Option>
                    <Option value={false}>Chưa tốt nghiệp</Option>
                  </Select>
                </Form.Item>
                <Button onClick={() => remove(name)}>Xóa</Button>
              </div>
            ))}
            <Button onClick={() => add()}>Thêm bằng cấp</Button>
          </>
        )}
      </Form.List>

      <Button type="primary" htmlType="submit">
        Tạo mới
      </Button>
    </Form>
  );
};

export default TeacherForm;
