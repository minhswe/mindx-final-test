import React, { useState, useEffect, useCallback } from "react";
import { Table, Pagination, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { getTeachers } from "../api/teacherApi";
import type { TeacherResponse } from "../types/index";
// Kiểu dữ liệu cho Degree
interface Degree {
  type: "Doctorate" | "Master" | "Bachelor" | "Associate";
  school: string;
  major: string;
  year: number;
}

interface TeacherListProps {
  refreshKey: number;
}

const TeacherList: React.FC<TeacherListProps> = ({ refreshKey }) => {
  const [teachers, setTeachers] = useState<TeacherResponse[]>([]);
  const [loading, setLoading] = useState(false);

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const fetchTeachers = useCallback(
    async (page = pagination.page, limit = pagination.limit) => {
      setLoading(true);
      try {
        const { data, pagination: pageInfo } = await getTeachers(page, limit);
        setTeachers(data);
        setPagination((prev) => ({
          ...prev,
          ...pageInfo,
        }));
      } catch (error) {
        console.error("Lỗi khi lấy danh sách giáo viên:", error);
      } finally {
        setLoading(false);
      }
    },
    [pagination.page, pagination.limit]
  );

  useEffect(() => {
    fetchTeachers();
  }, [fetchTeachers, refreshKey]);

  useEffect(() => {
    fetchTeachers(pagination.page, pagination.limit);
  }, [pagination.page, pagination.limit, refreshKey]);

  // Hàm chọn trình độ cao nhất
  const getHighestDegree = (degrees: Degree[] = []) => {
    if (!degrees.length) return "-";
    const priority: Record<Degree["type"], number> = {
      Doctorate: 4,
      Master: 3,
      Bachelor: 2,
      Associate: 1,
    };
    const sorted = [...degrees].sort((a, b) => {
      const pa = priority[a.type];
      const pb = priority[b.type];
      return pb - pa || b.year - a.year; // ưu tiên theo rank, sau đó theo năm
    });
    const top = sorted[0];
    return `${top.type} (${top.school})`;
  };

  const columns: ColumnsType<TeacherResponse> = [
    { title: "Mã", dataIndex: "code", key: "code" },
    { title: "Tên giáo viên", dataIndex: "name", key: "name" },
    {
      title: "Trình độ (cao nhất)",
      key: "degree",
      render: (_, record) =>
        getHighestDegree(
          (record.degrees || []).filter(
            (deg) =>
              deg.type === "Doctorate" ||
              deg.type === "Master" ||
              deg.type === "Bachelor" ||
              deg.type === "Associate"
          ) as Degree[]
        ),
    },
    {
      title: "Bộ môn",
      key: "teacherPositions",
      render: (_, record) =>
        record.teacherPositions?.length
          ? record.teacherPositions.map((pos) => (
              <Tag key={pos.code} color="blue">
                {pos.name}
              </Tag>
            ))
          : "-",
    },
    { title: "Địa chỉ", dataIndex: "address", key: "address" },
    {
      title: "Trạng thái",
      dataIndex: "isActive",
      key: "isActive",
      render: (isActive: boolean) =>
        isActive ? (
          <Tag color="green">Đang công tác</Tag>
        ) : (
          <Tag color="red">Ngưng công tác</Tag>
        ),
    },
  ];

  return (
    <div>
      <Table<TeacherResponse>
        dataSource={teachers}
        columns={columns}
        rowKey={(record) => record.code || record.email}
        pagination={false}
        loading={loading}
      />
      <Pagination
        current={pagination.page}
        total={pagination.total}
        pageSize={pagination.limit}
        showSizeChanger
        pageSizeOptions={["10", "20", "50"]} // các lựa chọn số item / trang
        onChange={(page, pageSize) =>
          setPagination((prev) => ({
            ...prev,
            page,
            limit: pageSize,
          }))
        }
        style={{ marginTop: 16, textAlign: "right" }}
      />
    </div>
  );
};

export default TeacherList;
