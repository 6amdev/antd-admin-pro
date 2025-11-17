import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { ProLayout } from '@ant-design/pro-components'
import { DashboardOutlined, UserOutlined, LogoutOutlined } from '@ant-design/icons'
import { Dropdown, message } from 'antd'
import { useAuth } from '@/hooks/useAuth'

export default function ProLayoutWrapper() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()
  const [pathname, setPathname] = useState(location.pathname)

  const handleLogout = async () => {
    const result = await logout()
    if (result.success) {
      message.success('ออกจากระบบสำเร็จ')
      navigate('/login')
    }
  }

  return (
    <ProLayout
      title="Admin Dashboard"
      logo="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg"
      layout="mix"
      location={{ pathname }}
      route={{
        path: '/',
        routes: [
          {
            path: '/dashboard',
            name: 'Dashboard',
            icon: <DashboardOutlined />,
          },
          {
            path: '/users',
            name: 'จัดการผู้ใช้',
            icon: <UserOutlined />,
          },
        ],
      }}
      menuItemRender={(item, dom) => (
        <div
          onClick={() => {
            setPathname(item.path || '/')
            navigate(item.path || '/')
          }}
        >
          {dom}
        </div>
      )}
      avatarProps={{
        src: user?.avatar,
        size: 'small',
        title: user?.username,
        render: (_, dom) => (
          <Dropdown
            menu={{
              items: [
                {
                  key: 'logout',
                  icon: <LogoutOutlined />,
                  label: 'ออกจากระบบ',
                  onClick: handleLogout,
                },
              ],
            }}
          >
            {dom}
          </Dropdown>
        ),
      }}
    >
      <Outlet />
    </ProLayout>
  )
}