import React, { useState, useEffect } from "react";
import { Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { TeacherPosition } from "../types/index";
import { getPositions } from "../api/teacherPositionApi";

const PositionList: React.FC = () => {
  const [positions, setPositions] = useState<TeacherPosition[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchPositions = async () => {
      setLoading(true);
      try {
        const response = await getPositions();
        setPositions(response.data ?? []);
      } catch (error) {
        console.error("Lỗi khi lấy danh sách vị trí công tác:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPositions();
  }, []);

  const columns: ColumnsType<TeacherPosition> = [
    {
      title: "STT",
      key: "index",
      render: (_text, _record, index) => index + 1,
      width: 60,
      align: "center",
    },
    {
      title: "Mã",
      dataIndex: "code",
      key: "code",
      width: 120,
    },
    {
      title: "Tên",
      dataIndex: "name",
      key: "name",
      width: 200,
    },
    {
      title: "Trạng Thái",
      dataIndex: "isActive",
      key: "isActive",
      render: (isActive: boolean) =>
        isActive ? (
          <Tag color="green">Hoạt động</Tag>
        ) : (
          <Tag color="red">Không hoạt động</Tag>
        ),
      width: 150,
      align: "center",
    },
    {
      title: "Mô tả",
      dataIndex: "des",
      key: "des",
    },
  ];

  return (
    <Table<TeacherPosition>
      rowKey="_id"
      columns={columns}
      dataSource={positions}
      loading={loading}
      bordered
    />
  );
};

export default PositionList;
