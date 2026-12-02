import React from 'react'
import ContactList from '../ContactList/ContactList'
import whatsappLogo from '../../assets/whatsapp-logo.svg'
import './Sidebar.css'

export default function Sidebar() {
  return (
    <aside className="sidebar">
        <h1 className="sidebar__title">
            <img className="sidebar__logo" src={whatsappLogo} alt="WhatsApp" />
            WhatsApp Web
        </h1>
        <ContactList/>
    </aside>
  )
}
