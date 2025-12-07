import {create} from 'zustand';
import {persist} from 'zustand/middleware';

export const useNote = create(persist(
    (set)=>({
        song: [],
        setSong: (payload)=>set((state)=>({
            song: [...state.song, payload]
        }))
    }),
    {name: "note"}
))