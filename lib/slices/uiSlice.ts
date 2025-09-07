import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

interface UiState {
  wsConnected: boolean
  currentGateId: string | null
  showTicketModal: boolean
  ticketData: any | null
}

const initialState: UiState = {
  wsConnected: false,
  currentGateId: null,
  showTicketModal: false,
  ticketData: null,
}

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setWsConnected: (state, action: PayloadAction<boolean>) => {
      state.wsConnected = action.payload
    },
    setCurrentGateId: (state, action: PayloadAction<string | null>) => {
      state.currentGateId = action.payload
    },
    showTicketModal: (state, action: PayloadAction<any>) => {
      state.showTicketModal = true
      state.ticketData = action.payload
    },
    hideTicketModal: (state) => {
      state.showTicketModal = false
      state.ticketData = null
    },
  },
})

export const { setWsConnected, setCurrentGateId, showTicketModal, hideTicketModal } = uiSlice.actions
export default uiSlice.reducer
