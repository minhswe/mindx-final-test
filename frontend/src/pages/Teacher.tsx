import React, { useState } from "react";
import { Tabs } from "antd";
import TeacherList from "../components/TeacherList";
import TeacherForm from "../components/TeacherForm";

const Teachers: React.FC = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const tabItems = [
    {
      key: "list",
      label: "Danh sách",
      children: <TeacherList refreshKey={refreshKey} />, // truyền refreshKey
    },
    {
      key: "create",
      label: "Tạo mới",
      children: (
        <TeacherForm
          onSuccess={() => setRefreshKey((prev) => prev + 1)} // tăng key để reload list
        />
      ),
    },
  ];

  return <Tabs defaultActiveKey="list" items={tabItems} />;
};

export default Teachers;
