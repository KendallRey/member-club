import { APP } from "../constants/APP"
import type { MemberFormSchemaType, MemberSchemaType } from "../schema/member"
import getDateToday, { generateID } from "../utils/helper"

// #region fetchMembers
export const fetchMembers = () => {
  const data = localStorage.getItem(APP.MEMBER_LIST)
  if (!data) return []
  try {
    return JSON.parse(data) as MemberSchemaType[];
  }
  catch {
    return []
  }
}
// #endregion

// #region fetchMember
export const fetchMember = (id: string) => {
  const data = localStorage.getItem(APP.MEMBER_LIST) ?? "[]"
  try {
    const currentList = (JSON.parse(data) ?? []) as MemberSchemaType[];

    const member = currentList.find((item) => item.id == id);

    if(!member)
      return { error: { message: "Member not found"} }
  
    return { data: member } 
  }
  catch (e) {
    return { error: { message: "Something went wrong!"} }
  }
}
// #endregion

// #region loginMember
export const loginMember = (email: string, password: string) => {
  const data = localStorage.getItem(APP.MEMBER_LIST) ?? "[]"
  try {
    const currentList = (JSON.parse(data) ?? []) as MemberSchemaType[];

    const member = currentList.find((item) => item.email == email);

    if(!member)
      return { error: { message: "Member not found"} }

    if(!member.temp_password && member.password != password)
      return { error: { message: "Authentication Failed"} }

    if(member.temp_password == password) 
      return { data: member, changePassFirst: true } 

    if(member.password != password)
      return { error: { message: "Authentication Failed"} }
  
    return { data: member } 
  }
  catch (e) {
    return { error: { message: "Something went wrong!"} }
  }
}
// #endregion

// #region changePasswordMember
export const changePasswordMember = (id: string, newPassword: string) => {
  const data = localStorage.getItem(APP.MEMBER_LIST) ?? "[]"
  try {
    const currentList = (JSON.parse(data) ?? []) as MemberSchemaType[];

    const member = currentList.find((item) => item.id == id);

    if(!member)
      return { error: { message: "Member not found"} }

    const updatedList = currentList.map((item) => {
      if(item.id == member.id) {
        return {
          ...item,
          temp_password: "",
          password: newPassword,
        }
      }
      return item
    })

    localStorage.setItem(APP.MEMBER_LIST, JSON.stringify(updatedList))

    return { data: member} 
  }
  catch (e) {
    return { error: { message: "Something went wrong!"} }
  }
}
// #endregion

// #region registerMember
export const registerMember = (member: MemberFormSchemaType) => {
  const data = localStorage.getItem(APP.MEMBER_LIST) ?? "[]"
  try {
    const currentList = (JSON.parse(data) ?? []) as MemberSchemaType[];

    const newMember = {
        id: generateID(member.email),
        date_registered: getDateToday(),
        ...member
      }

    currentList.push(newMember)
    
    localStorage.setItem(APP.MEMBER_LIST, JSON.stringify(currentList))
    
    return { data: member } 
  }
  catch (e) {
    return { error: { message: "Something went wrong!"} }
  }
}
// #endregion

// #region updateMember
export const updateMember = (id: string, member: MemberFormSchemaType) => {
  const data = localStorage.getItem(APP.MEMBER_LIST) ?? "[]"
  try {
    const currentList = (JSON.parse(data) ?? []) as MemberSchemaType[];
    const updatedList = currentList.map((item) => {
      if(item.id == id) {
        return {
          ...item,
          ...member,
        }
      }
      return item
    })

    localStorage.setItem(APP.MEMBER_LIST, JSON.stringify(updatedList))

    return { data: member } 
  }
  catch (e) {
    return { error: { message: "Something went wrong!"} }
  }
}
// #endregion