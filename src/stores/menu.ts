import { defineStore } from 'pinia'

export interface MenuItem {
  label: string
  icon: string
  href?: string
  action?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const useMenuStore = defineStore('menu', () => {
  const sections: MenuSection[] = [
    {
      title: 'Principal',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
      ],
    },
    {
      title: 'Recrutamento',
      items: [
        { label: 'Vagas', icon: 'tag', href: '/vagas' },
        { label: 'Candidatos', icon: 'users', href: '/candidatos' },
        { label: 'Candidaturas', icon: 'forms', href: '/candidaturas' },
        { label: 'Empresas', icon: 'globe', href: '/empresas' },
      ],
    },
    {
      title: 'Comunicação',
      items: [
        { label: 'Caixa de entrada', icon: 'mail', href: '/inbox', badge: '5' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: '/profile' },
        { label: 'Configurações', icon: 'settings', href: '/settings' },
      ],
    },
  ]

  const footerItems: MenuItem[] = [{ label: 'Sair', icon: 'logout', action: 'logout' }]

  return { sections, footerItems }
})
