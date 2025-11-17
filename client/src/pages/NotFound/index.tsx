import { Result, Button } from 'antd'
import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="tw-flex tw-items-center tw-justify-center tw-min-h-screen">
      <Result
        status="404"
        title="404"
        subTitle="ขออภัย, ไม่พบหน้าที่คุณกำลังมองหา"
        extra={
          <Button type="primary" onClick={() => navigate('/dashboard')}>
            กลับหน้าหลัก
          </Button>
        }
      />
    </div>
  )
}