interface ProfileLikeListener {
  /**
   * 当接收到个人资料点赞的资源信息时调用的回调函数
   */
  onProfileLikeScidResourceInfo: () => void
}

export interface NodeIKernelProfileLikeService {
  /**
   * 添加内核资料点赞监听器
   * @param listener - 监听器函数，用于接收点赞事件
   */
  addKernelProfileLikeListener: (listener: ProfileLikeListener) => void

  /**
   * 移除内核资料点赞监听器
   * @param listener - 要移除的监听器函数
   */
  removeKernelProfileLikeListener: (listener: ProfileLikeListener) => void

  /**
   * 设置好友资料的点赞状态
   */
  setBuddyProfileLike: (params: {
    friendUid: string
    sourceId: number
    doLikeCount: number
    doLikeTollCount: number
  }) => WrapperAsyncResponse<{
    succCounts: number
  }>

  /**
   * 获取好友资料的点赞状态
   * @param buddyId - 好友的唯一标识符
   * @returns 点赞状态
   */
  getBuddyProfileLike: (buddyId: string) => Promise<unknown>

  /**
   * 获取资料点赞的 SCID 资源信息
   * @param scid - SCID 唯一标识符
   * @returns 资源信息
   */
  getProfileLikeScidResourceInfo: (scid: string) => Promise<any>
}
