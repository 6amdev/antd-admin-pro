import { LoginForm, ProFormText, ProFormCheckbox } from '@ant-design/pro-components'
import { LockOutlined, UserOutlined } from '@ant-design/icons'
import { message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleSubmit = async (values: any) => {
    try {
      const result = await login(values)
      
      if (result.success) {
        message.success('เข้าสู่ระบบสำเร็จ')
        navigate('/dashboard')
      } else {
        message.error(result.errorMessage || 'เข้าสู่ระบบไม่สำเร็จ')
      }
    } catch (error) {
      message.error('เกิดข้อผิดพลาด')
    }
  }

  return (
    <div className="tw-min-h-screen tw-flex tw-items-center tw-justify-center tw-bg-gradient-to-br tw-from-blue-50 tw-to-indigo-100">
      <div className="tw-w-full tw-max-w-md">
        <div className="tw-text-center tw-mb-8">
          <div className="tw-inline-block tw-p-4 tw-bg-blue-600 tw-rounded-full tw-mb-4">
            <UserOutlined className="tw-text-4xl tw-text-white" />
          </div>
          <h1 className="tw-text-3xl tw-font-bold tw-text-gray-800">Admin Dashboard</h1>
          <p className="tw-text-gray-600 tw-mt-2">ระบบจัดการหลังบ้าน</p>
        </div>

        <div className="tw-bg-white tw-rounded-2xl tw-shadow-2xl tw-p-8">
          <LoginForm
            onFinish={handleSubmit}
            submitter={{
              searchConfig: {
                submitText: 'เข้าสู่ระบบ',
              },
              submitButtonProps: {
                size: 'large',
                className: 'tw-w-full tw-bg-blue-600 hover:tw-bg-blue-700 tw-h-12',
              },
            }}
          >
            <ProFormText
              name="username"
              fieldProps={{
                size: 'large',
                prefix: <UserOutlined />,
              }}
              placeholder="Username"
              rules={[{ required: true, message: 'กรุณากรอก Username' }]}
            />
            <ProFormText.Password
              name="password"
              fieldProps={{
                size: 'large',
                prefix: <LockOutlined />,
              }}
              placeholder="Password"
              rules={[{ required: true, message: 'กรุณากรอกรหัสผ่าน' }]}
            />
            <div className="tw-flex tw-justify-between tw-items-center tw-mb-6">
              <ProFormCheckbox noStyle name="remember">
                จดจำฉันไว้
              </ProFormCheckbox>
              <a className="tw-text-blue-600">ลืมรหัสผ่าน?</a>
            </div>
          </LoginForm>
        </div>
      </div>
    </div>
  )
}