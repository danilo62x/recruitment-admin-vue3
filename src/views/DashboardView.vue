<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Dashboard</h1>
        <p class="mt-1 text-sm text-muted">
          Visão geral do recrutamento nos últimos 30 dias.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card">
          <option>Últimos 30 dias</option>
          <option>Últimos 7 dias</option>
          <option>Este mês</option>
          <option>Este ano</option>
        </select>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" :size="16" /> Nova vaga
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatsCard title="Vagas Abertas" value="47" icon="tag" accent="brand" trend="up" trend-value="12,5%" />
      <StatsCard title="Candidatos" value="1.284" icon="users" accent="success" trend="up" trend-value="8,3%" />
      <StatsCard title="Candidaturas" value="3.918" icon="forms" accent="warning" trend="up" trend-value="15,1%" />
      <StatsCard title="Empresas Parceiras" value="126" icon="globe" accent="info" trend="up" trend-value="3,7%" />
    </div>

    <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <CardComponent title="Candidaturas por mês" subtitle="Volume de candidaturas no semestre" icon="chart" class="xl:col-span-2">
        <div class="space-y-4">
          <div v-for="row in candidaturasChart" :key="row.label" class="flex items-center gap-4">
            <span class="w-12 text-xs font-medium text-muted">{{ row.label }}</span>
            <div class="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                class="bg-brand-500 transition-all"
                :style="{ width: row.value + '%' }"
              />
            </div>
            <span class="w-16 text-right text-sm font-medium text-heading">
              {{ row.total }}
            </span>
          </div>
        </div>
      </CardComponent>

      <CardComponent title="Vagas por área" subtitle="Top 5 áreas com mais vagas abertas" icon="tag">
        <ul class="space-y-4">
          <li v-for="area in vagasPorArea" :key="area.label" class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span
                class="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold"
                :class="area.bg"
              >
                {{ area.label.charAt(0) }}
              </span>
              <div>
                <p class="text-sm font-medium text-heading">{{ area.label }}</p>
                <p class="text-xs text-muted">{{ area.vagas }} vagas abertas</p>
              </div>
            </div>
            <span
              class="text-xs font-semibold"
              :class="area.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'"
            >
              {{ area.delta }}
            </span>
          </li>
        </ul>
      </CardComponent>
    </div>

    <CardComponent title="Candidaturas recentes" subtitle="Últimas inscrições registradas na plataforma" icon="forms">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="py-3 pr-4 font-medium">Candidato</th>
              <th class="py-3 pr-4 font-medium">Vaga</th>
              <th class="py-3 pr-4 font-medium">Empresa</th>
              <th class="py-3 pr-4 font-medium">Etapa</th>
              <th class="py-3 pr-4 font-medium">Data</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in recentActivity" :key="row.id" class="text-body">
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <span class="text-heading">{{ row.name }}</span>
                </div>
              </td>
              <td class="py-3 pr-4">{{ row.vaga }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.empresa }}</td>
              <td class="py-3 pr-4">
                <span
                  :class="[
                    'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                    statusClass(row.etapa),
                  ]"
                >
                  {{ row.etapa }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.date }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import StatsCard from '@/components/ui/StatsCard.vue'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()

onMounted(() => ui.setPageTitle('Dashboard'))

const candidaturasChart = [
  { label: 'Jan', value: 52, total: '418' },
  { label: 'Fev', value: 68, total: '547' },
  { label: 'Mar', value: 44, total: '354' },
  { label: 'Abr', value: 81, total: '649' },
  { label: 'Mai', value: 100, total: '803' },
  { label: 'Jun', value: 74, total: '592' },
]

const vagasPorArea = [
  { label: 'Tecnologia', vagas: '18', delta: '+22,4%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Comercial', vagas: '9', delta: '+5,0%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Marketing', vagas: '7', delta: '+11,1%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Financeiro', vagas: '6', delta: '-3,2%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Operações', vagas: '4', delta: '+0,0%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
]

const recentActivity = [
  { id: 1, name: 'Ana Lima', initials: 'AL', vaga: 'Desenvolvedora Sênior', empresa: 'TechBrasil Ltda', etapa: 'Entrevista', date: 'Hoje, 09:42' },
  { id: 2, name: 'Carlos Mendes', initials: 'CM', vaga: 'Analista de Marketing', empresa: 'MídiaOn S.A.', etapa: 'Triagem', date: 'Hoje, 08:15' },
  { id: 3, name: 'Fernanda Souza', initials: 'FS', vaga: 'Gerente Comercial', empresa: 'VendaMais Ltda', etapa: 'Teste técnico', date: 'Ontem, 17:30' },
  { id: 4, name: 'Ricardo Alves', initials: 'RA', vaga: 'Designer UX/UI', empresa: 'Estúdio Criativo', etapa: 'Aprovado', date: 'Ontem, 14:10' },
  { id: 5, name: 'Patricia Rocha', initials: 'PR', vaga: 'Analista Financeiro', empresa: 'FinGroup S.A.', etapa: 'Reprovado', date: '25/06/2026' },
]

function statusClass(etapa: string) {
  if (etapa === 'Aprovado') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (etapa === 'Triagem' || etapa === 'Entrevista') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (etapa === 'Teste técnico') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (etapa === 'Reprovado') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}
</script>
