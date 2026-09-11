import { useQuery } from '@tanstack/react-query';
import * as userService from '../services/user.service';

export const userKeys = {
  all: ['users'] as const,
};

export function useAllUsers() {
  return useQuery({
    queryKey: userKeys.all,
    queryFn: () => userService.getAllUserDocs(),
  });
}
