<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Candidaturas</h1>
      <p class="mt-1 text-sm text-muted">
        Acompanhe o funil de seleção de todas as candidaturas ativas.
      </p>
    </div>

    <CardComponent title="Listagem de Candidaturas" subtitle="Filtre por etapa ou pesquise por candidato ou vaga" icon="forms">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar candidatura..."
              class="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="etapaFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todas as etapas</option>
            <option value="Triagem">Triagem</option>
            <option value="Entrevista">Entrevista</option>
            <option value="Teste técnico">Teste técnico</option>
            <option value="Oferta">Oferta</option>
            <option value="Aprovado">Aprovado</option>
            <option value="Reprovado">Reprovado</option>
          </select>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} {{ selected.length === 1 ? 'candidatura selecionada' : 'candidaturas selecionadas' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
          <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Reprovar</button>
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
              <th class="py-3 pr-4 font-medium">Candidato</th>
              <th class="py-3 pr-4 font-medium">Vaga</th>
              <th class="py-3 pr-4 font-medium">Empresa</th>
              <th class="py-3 pr-4 font-medium">Etapa</th>
              <th class="py-3 pr-4 font-medium">Nota</th>
              <th class="py-3 pr-4 font-medium">Aplicação</th>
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
              <td class="py-3 pr-4">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    {{ row.initials }}
                  </span>
                  <span class="font-medium text-heading">{{ row.candidato }}</span>
                </div>
              </td>
              <td class="py-3 pr-4">{{ row.vaga }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.empresa }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', etapaClass(row.etapa)]">
                  {{ row.etapa }}
                </span>
              </td>
              <td class="py-3 pr-4">
                <div class="flex items-center gap-1">
                  <span class="text-sm font-medium text-heading">{{ row.nota }}</span>
                  <span class="text-xs text-muted">/10</span>
                </div>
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
                Nenhuma candidatura encontrada.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} candidaturas</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">3</button>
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
onMounted(() => ui.setPageTitle('Candidaturas'))

const rows = [
  { id: '1', candidato: 'Ana Lima', initials: 'AL', vaga: 'Desenvolvedora Sênior', empresa: 'TechBrasil Ltda', etapa: 'Entrevista', nota: '8,5', data: '10/06/2026' },
  { id: '2', candidato: 'Carlos Mendes', initials: 'CM', vaga: 'Analista de Marketing', empresa: 'MídiaOn S.A.', etapa: 'Triagem', nota: '7,0', data: '09/06/2026' },
  { id: '3', candidato: 'Fernanda Souza', initials: 'FS', vaga: 'Gerente Comercial', empresa: 'VendaMais Ltda', etapa: 'Teste técnico', nota: '9,0', data: '07/06/2026' },
  { id: '4', candidato: 'Ricardo Alves', initials: 'RA', vaga: 'Designer UX/UI', empresa: 'Estúdio Criativo', etapa: 'Aprovado', nota: '9,5', data: '05/06/2026' },
  { id: '5', candidato: 'Patricia Rocha', initials: 'PR', vaga: 'Analista Financeiro', empresa: 'FinGroup S.A.', etapa: 'Reprovado', nota: '5,5', data: '04/06/2026' },
  { id: '6', candidato: 'Eduardo Castro', initials: 'EC', vaga: 'Engenheiro de Dados', empresa: 'DataFlow Ltda', etapa: 'Oferta', nota: '9,2', data: '02/06/2026' },
  { id: '7', candidato: 'Juliana Martins', initials: 'JM', vaga: 'Estagiária de RH', empresa: 'RH Conecta', etapa: 'Entrevista', nota: '8,0', data: '01/06/2026' },
  { id: '8', candidato: 'Bruno Nascimento', initials: 'BN', vaga: 'Coordenador de Operações', empresa: 'LogTech S.A.', etapa: 'Triagem', nota: '7,8', data: '30/05/2026' },
  { id: '9', candidato: 'Tatiane Ferreira', initials: 'TF', vaga: 'Dev Mobile React Native', empresa: 'AppMakers Ltda', etapa: 'Aprovado', nota: '9,8', data: '28/05/2026' },
  { id: '10', candidato: 'Rodrigo Pinto', initials: 'RP', vaga: 'Analista Jurídico', empresa: 'LegalPro Ltda', etapa: 'Reprovado', nota: '6,0', data: '25/05/2026' },
]

const search = ref('')
const etapaFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.candidato.toLowerCase().includes(search.value.toLowerCase()) && !r.vaga.toLowerCase().includes(search.value.toLowerCase())) return false
    if (etapaFilter.value && r.etapa !== etapaFilter.value) return false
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

function etapaClass(etapa: string) {
  if (etapa === 'Aprovado') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (etapa === 'Oferta') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (etapa === 'Entrevista' || etapa === 'Triagem') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (etapa === 'Teste técnico') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (etapa === 'Reprovado') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
}
</script>
