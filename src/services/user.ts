import request from '@/utils/request';

export interface UserData {
  id: string;
  vlid: string;
  email: string;
  contact: string;
  phone: string;
  source: string;
  financialInfo: string;
  contractInfo: {
    company: string;
    companyId: string;
    sales: string;
    salesEmail: string;
  };
  personnelInfo: {
    sales: string;
    salesEmail: string;
    ae: string;
    aeEmail: string;
  };
}

export interface UserQueryParams {
  vlid?: string;
  contractInfo?: string;
  source?: string;
  page?: number;
  pageSize?: number;
}

export interface UserListResponse {
  data: UserData[];
  total: number;
  page: number;
  pageSize: number;
}

export const userService = {
  // 获取用户列表
  getUsers: (params: UserQueryParams): Promise<UserListResponse> => {
    return request.get('/users', params);
  },

  // 获取用户详情
  getUserById: (id: string): Promise<UserData> => {
    return request.get(`/users/${id}`);
  },

  // 创建用户
  createUser: (user: Omit<UserData, 'id'>): Promise<UserData> => {
    return request.post('/users', user);
  },

  // 更新用户
  updateUser: (id: string, user: Partial<UserData>): Promise<UserData> => {
    return request.put(`/users/${id}`, user);
  },

  // 删除用户
  deleteUser: (id: string): Promise<void> => {
    return request.delete(`/users/${id}`);
  },

  // 认领用户
  claimUser: (id: string): Promise<void> => {
    return request.post(`/users/${id}/claim`);
  },

  // 冻结用户
  freezeUser: (id: string): Promise<void> => {
    return request.post(`/users/${id}/freeze`);
  },

  // 导出用户数据
  exportUsers: (params: UserQueryParams): Promise<Blob> => {
    return request.get('/users/export', params);
  },
};
