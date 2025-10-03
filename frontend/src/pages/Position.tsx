import React, { useState } from "react";
import { Tabs } from "antd";
import PositionList from "../components/TeacherPositionList";
import PositionForm from "../components/TeacherPositionForm";

const Positions: React.FC = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <Tabs defaultActiveKey="list">
      <Tabs.TabPane tab="Danh sách" key="list">
        <PositionList key={refreshKey} />
      </Tabs.TabPane>
      <Tabs.TabPane tab="Tạo mới" key="create">
        <PositionForm onSuccess={() => setRefreshKey((prev) => prev + 1)} />
      </Tabs.TabPane>
    </Tabs>
  );
};

export default Positions;
