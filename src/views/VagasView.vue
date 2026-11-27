<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Vagas</h1>
      <p class="mt-1 text-sm text-muted">
        Gerencie todas as vagas abertas, em seleção e encerradas.
      </p>
    </div>

    <CardComponent title="Listagem de Vagas" subtitle="Filtre por status e pesquise por título ou empresa" icon="tag">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar vaga..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos os status</option>
            <option value="Aberta">Aberta</option>
            <option value="Em seleção">Em seleção</option>
            <option value="Encerrada">Encerrada</option>
          </select>
          <button class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <IconBase name="plus" :size="14" /> Nova vaga
          </button>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'vaga selecionada' : 'vagas selecionadas' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
          <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Encerrar</button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="w-12 py-3">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                  @change="toggleAll"
                />
              </th>
              <th class="py-3 pr-4 font-medium">Título</th>
              <th class="py-3 pr-4 font-medium">Empresa</th>
              <th class="py-3 pr-4 font-medium">Área</th>
              <th class="py-3 pr-4 font-medium">Tipo</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Publicada em</th>
              <th class="py-3 pr-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in filteredRows" :key="row.id" class="text-body">
              <td class="py-3">
                <input
                  type="checkbox"
                  v-model="selected"
                  :value="row.id"
                  class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                />
              </td>
              <td class="py-3 pr-4 font-medium text-heading">{{ row.titulo }}</td>
              <td class="py-3 pr-4">{{ row.empresa }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.area }}</td>
              <td class="py-3 pr-4">
                <span class="rounded-full border border-themed px-2 py-0.5 text-xs text-muted">{{ row.tipo }}</span>
              </td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.data }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center justify-end gap-1">
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="eye" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                    <IconBase name="edit" :size="16" />
                  </button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                    <IconBase name="trash" :size="16" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="8" class="py-8 text-center text-sm text-muted">
                Nenhuma vaga encontrada.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} vagas</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
          </div>
        </div>
      </template>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()
onMounted(() => ui.setPageTitle('Vagas'))

const rows = [
  { id: '1', titulo: 'Desenvolvedora Sênior', empresa: 'TechBrasil Ltda', area: 'Tecnologia', tipo: 'CLT', status: 'Aberta', data: '10/06/2026' },
  { id: '2', titulo: 'Analista de Marketing Digital', empresa: 'MídiaOn S.A.', area: 'Marketing', tipo: 'CLT', status: 'Em seleção', data: '05/06/2026' },
  { id: '3', titulo: 'Gerente Comercial', empresa: 'VendaMais Ltda', area: 'Comercial', tipo: 'CLT', status: 'Aberta', data: '02/06/2026' },
  { id: '4', titulo: 'Designer UX/UI', empresa: 'Estúdio Criativo', area: 'Design', tipo: 'PJ', status: 'Encerrada', data: '20/05/2026' },
  { id: '5', titulo: 'Analista Financeiro Pleno', empresa: 'FinGroup S.A.', area: 'Financeiro', tipo: 'CLT', status: 'Aberta', data: '15/05/2026' },
  { id: '6', titulo: 'Estagiário de Recursos Humanos', empresa: 'RH Conecta', area: 'RH', tipo: 'Estágio', status: 'Em seleção', data: '12/05/2026' },
  { id: '7', titulo: 'Engenheiro de Dados', empresa: 'DataFlow Ltda', area: 'Tecnologia', tipo: 'PJ', status: 'Aberta', data: '08/05/2026' },
  { id: '8', titulo: 'Coordenador de Operações', empresa: 'LogTech S.A.', area: 'Operações', tipo: 'CLT', status: 'Em seleção', data: '01/05/2026' },
  { id: '9', titulo: 'Desenvolvedor Mobile React Native', empresa: 'AppMakers Ltda', area: 'Tecnologia', tipo: 'Freelance', status: 'Aberta', data: '28/04/2026' },
  { id: '10', titulo: 'Analista de Suporte N2', empresa: 'SupportPro', area: 'Tecnologia', tipo: 'CLT', status: 'Encerrada', data: '20/04/2026' },
]

const search = ref('')
const statusFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.titulo.toLowerCase().includes(search.value.toLowerCase()) && !r.empresa.toLowerCase().includes(search.value.toLowerCase())) return false
    if (statusFilter.value && r.status !== statusFilter.value) return false
    return true
  })
)

const allSelected = computed(
  () => filteredRows.value.length > 0 && filteredRows.value.every((r) => selected.value.includes(r.id))
)

function toggleAll() {
  if (allSelected.value) selected.value = []
  else selected.value = filteredRows.value.map((r) => r.id)
}

function statusClass(status: string) {
  if (status === 'Aberta') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em seleção') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}
</script>
