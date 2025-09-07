import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import type { RootState } from "./store"
import { Category, CheckoutResponse, Gate, RushHour, Subscription, Ticket, User, Vacation, Zone } from "@/types/types"

const baseUrl = "http://localhost:3000/api/v1"
const baseQuery = fetchBaseQuery({
  baseUrl,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token
    if (token) {
      headers.set("authorization", `Bearer ${token}`)
    }
    return headers
  },
})


export const parkingApi = createApi({
  reducerPath: "parkingApi",
  baseQuery,
  tagTypes: ["Zone", "Gate", "Ticket", "Subscription", "User", "Category", "RushHour", "Vacation"],
  endpoints: (builder) => ({
    // Auth
    login: builder.mutation<{ user: User; token: string }, { username: string; password: string }>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
    }),

    // Gates and Zones
    getGates: builder.query<Gate[], void>({
      query: () => "/master/gates",
      providesTags: ["Gate"],
    }),

    getZonesByGate: builder.query<Zone[], string>({
      query: (gateId) => `/master/zones?gateId=${gateId}`,
      providesTags: ["Zone"],
    }),

    // Subscriptions
    getSubscription: builder.query<Subscription, string>({
      query: (id) => `/subscriptions/${id}`,
      providesTags: ["Subscription"],
    }),

    // Tickets
    checkin: builder.mutation<
      { ticket: Ticket; zoneState: Zone },
      {
        gateId: string
        zoneId: string
        type: "visitor" | "subscriber"
        subscriptionId?: string
      }
    >({
      query: (body) => ({
        url: "/tickets/checkin",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Zone", "Ticket"],
    }),

    checkout: builder.mutation<
      CheckoutResponse,
      {
        ticketId: string
        forceConvertToVisitor?: boolean
      }
    >({
      query: (body) => ({
        url: "/tickets/checkout",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Zone", "Ticket"],
    }),

    getTicket: builder.query<Ticket, string>({
      query: (id) => `/tickets/${id}`,
      providesTags: ["Ticket"],
    }),

    // Admin endpoints
    getUsers: builder.query<User[], void>({
      query: () => "/admin/users",
      providesTags: ["User"],
    }),

    createUser: builder.mutation<User, { username: string; password: string; role: "admin" | "employee" }>({
      query: (body) => ({
        url: "/admin/users",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
    }),

    getParkingStateReport: builder.query<Zone[], void>({
      query: () => "/admin/reports/parking-state",
      providesTags: ["Zone"],
    }),

    updateZoneOpen: builder.mutation<Zone, { id: string; open: boolean }>({
      query: ({ id, open }) => ({
        url: `/admin/zones/${id}/open`,
        method: "PUT",
        body: { open },
      }),
      invalidatesTags: ["Zone"],
    }),

    getCategories: builder.query<Category[], void>({
      query: () => "/master/categories",
      providesTags: ["Category"],
    }),

    updateCategory: builder.mutation<Category, { id: string } & Partial<Category>>({
      query: ({ id, ...body }) => ({
        url: `/admin/categories/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Category"],
    }),

    // Subscription management endpoints
    getSubscriptions: builder.query<Subscription[], void>({
      query: () => "/admin/subscriptions",
      providesTags: ["Subscription"],
    }),

    createSubscription: builder.mutation<
      Subscription,
      {
        userName: string
        category: string
        cars: Array<{ plate: string; brand: string; model: string; color: string }>
        startsAt: string
        expiresAt: string
      }
    >({
      query: (body) => ({
        url: "/admin/subscriptions",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Subscription"],
    }),

    // Rush hours management endpoints
    getRushHours: builder.query<RushHour[], void>({
      query: () => "/admin/rush-hours",
      providesTags: ["RushHour"],
    }),

    createRushHour: builder.mutation<RushHour, { weekDay: number; from: string; to: string }>({
      query: (body) => ({
        url: "/admin/rush-hours",
        method: "POST",
        body,
      }),
      invalidatesTags: ["RushHour"],
    }),

    deleteRushHour: builder.mutation<void, string>({
      query: (id) => ({
        url: `/admin/rush-hours/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["RushHour"],
    }),

    // Vacations management endpoints
    getVacations: builder.query<Vacation[], void>({
      query: () => "/admin/vacations",
      providesTags: ["Vacation"],
    }),

    createVacation: builder.mutation<Vacation, { name: string; from: string; to: string }>({
      query: (body) => ({
        url: "/admin/vacations",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Vacation"],
    }),

    deleteVacation: builder.mutation<void, string>({
      query: (id) => ({
        url: `/admin/vacations/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Vacation"],
    }),
  }),
})

export const {
  useLoginMutation,
  useGetGatesQuery,
  useGetZonesByGateQuery,
  useGetSubscriptionQuery,
  useCheckinMutation,
  useCheckoutMutation,
  useGetTicketQuery,
  useGetUsersQuery,
  useCreateUserMutation,
  useGetParkingStateReportQuery,
  useUpdateZoneOpenMutation,
  useGetCategoriesQuery,
  useUpdateCategoryMutation,
  useGetSubscriptionsQuery,
  useCreateSubscriptionMutation,
  useGetRushHoursQuery,
  useCreateRushHourMutation,
  useDeleteRushHourMutation,
  useGetVacationsQuery,
  useCreateVacationMutation,
  useDeleteVacationMutation,
} = parkingApi
