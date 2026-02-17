import { createSlice } from '@reduxjs/toolkit'
import Todolist from '../../components/Todolist'

const initialState = {
  Todolist: [
    {
id: Math.random(),
titel :"todo item 1",
description: "description todo item 1",
IsDone : false,
},
 {
id: Math.random(),
titel :"todo item 2",
description: "description todo item 2",
IsDone : false,
},

 {
id: Math.random(),
titel :"todo item 3",
description: "description todo item 3",
IsDone : true,
},
],
};


export const todoslice = createSlice({
  name: 'todo',
  initialState,
  reducers: {

    incrementByAmount: (state, action) => {
      state.value += action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount } = todoslice.actions

export default todoslice.reducer