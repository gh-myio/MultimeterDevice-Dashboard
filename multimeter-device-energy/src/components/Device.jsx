import { useParams } from "react-router-dom";

function Device() {
    
  const { deviceName } = useParams(); // pega o nome da URL
  const dashboardId = "97e75560-7c7a-11f0-a06d-e9509531b1d5";
  const publicId = "34609e70-567e-11ef-ad2c-53aeabe7d3fa";

  return (
    <iframe
      src={`https://dashboard.myio-bas.com/dashboard/${dashboardId}?publicId=${publicId}&deviceName=${deviceName}`}
      title="Embedded Device Dashboard"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        border: "none",
      }}
      allowFullScreen
    />
  );
}

export default Device;
