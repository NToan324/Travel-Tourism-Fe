import { httpClient as axios } from '@/http'
import { ApiResponse } from '@/http/types/http.response'
import { User } from '@/types/auth.type'
import { UpdateProfilePayload } from '@/types/user.type'

class UserService {
  async updateProfile(payload: Partial<UpdateProfilePayload>) {
    const response = await axios.put<ApiResponse<User>>('/users/profile', payload)
    return response.data
  }
}
const userService = new UserService()
export default userService
