import { useRef } from 'react'
import { PageContainer, ProTable } from '@ant-design/pro-components'
import type { ActionType, ProColumns } from '@ant-design/pro-components'
import { Button, message, Popconfirm, Tag } from 'antd'
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons'
import { getUsers, deleteUser } from '@/services/parse/user'
import type { User } from '@/types'

export default function Users() {
  const actionRef = useRef<ActionType>()

  const handleDelete = async (id: string) => {
    const hide = message.loading('กำลังลบ...')
    try {
      const result = await deleteUser(id)
      hide()
      
      if (result.success) {
        message.success('ลบสำเร็จ')
        actionRef.current?.reload()
      } else {
        message.error(result.errorMessage)
      }
    } catch (error) {
      hide()
      message.error('ลบไม่สำเร็จ')
    }
  }

  const columns: ProColumns<User>[] = [
    {
      title: 'Username',
      dataIndex: 'username',
      copyable: true,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      copyable: true,
    },
    {
      title: 'Role',
      dataIndex: 'role',
      render: (_, record) => (
        <Tag color="blue">{record.role || 'user'}</Tag>
      ),
    },
    {
      title: 'วันที่สร้าง',
      dataIndex: 'createdAt',
      valueType: 'dateTime',
      hideInSearch: true,
    },
    {
      title: 'การจัดการ',
      valueType: 'option',
      render: (_, record) => [
        <Popconfirm
          key="delete"
          title="ยืนยันการลบ"
          onConfirm={() => handleDelete(record.id)}
          okText="ใช่"
          cancelText="ไม่"
        >
          <Button type="link" danger icon={<DeleteOutlined />}>
            ลบ
          </Button>
        </Popconfirm>,
      ],
    },
  ]

  return (
    <PageContainer>
      <ProTable<User>
        headerTitle="จัดการผู้ใช้"
        actionRef={actionRef}
        rowKey="id"
        toolBarRender={() => [
          <Button key="add" icon={<PlusOutlined />} type="primary">
            เพิ่มผู้ใช้
          </Button>,
        ]}
        request={async (params) => {
          const result = await getUsers({
            current: params.current,
            pageSize: params.pageSize,
            keyword: params.username || params.email,
          })
          
          return {
            data: result.data || [],
            success: result.success,
            total: result.total || 0,
          }
        }}
        columns={columns}
      />
    </PageContainer>
  )
}