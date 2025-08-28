import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import type { MemberFormSchemaType } from '../schema/member'

type State = StoreForm<MemberFormSchemaType>

type Actions = StoreActions

export const useMemberFormStore = create<State & Actions>()(
  immer((set) => ({
    form: {},
    error: {},
    onChange: (e) => {
      const { name, value } = e.target
      set((state) => {
        state.form = { ...state.form, [name]: value }
        state.error = { ...state.error, [name]: "" }
      })
    },
    reset: () => {
      set((state) => {
        state.form = {}
        state.error = {}
      })
    },
    setErrors: (err) => {
      set((state) => {
        state.error = err
      })
    },
    setForm: (form) => {
      set((state) => {
        state.error = {}
        state.form = form
      })
    },
  })),
)
