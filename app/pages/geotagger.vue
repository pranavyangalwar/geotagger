<template>
  <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <div class="reveal">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p class="text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Tool</p>
          <h1 class="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">Photo Geotagger</h1>
          <p class="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
            Add GPS coordinates to your photos in the browser. Your images stay on your device.
          </p>
        </div>
        <div class="flex items-center gap-2">
          <UBadge color="primary" variant="subtle">Client-side</UBadge>
          <UBadge color="neutral" variant="subtle">EXIF GPS</UBadge>
        </div>
      </div>
    </div>

    <div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-5">
      <!-- Left: upload + list -->
      <div class="space-y-6 lg:col-span-2">
        <div class="glass-card reveal p-5 delay-100">
          <div class="flex items-center justify-between gap-3">
            <h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-white">1. Upload photos</h2>
            <span class="text-xs text-zinc-500 dark:text-zinc-400">{{ images.length }} file{{ images.length === 1 ? '' : 's' }}</span>
          </div>

          <div
            class="upload-zone mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-10 text-center"
            :class="dragOver ? 'drag-over border-emerald-500 bg-emerald-500/10' : 'border-zinc-300 bg-zinc-50/50 dark:border-white/15 dark:bg-white/[0.02]'"
            @dragover.prevent="dragOver = true"
            @dragleave.prevent="dragOver = false"
            @drop.prevent="onDrop"
            @click="fileInput?.click()"
          >
            <div class="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <UIcon name="i-lucide-upload-cloud" class="h-6 w-6" />
            </div>
            <p class="mt-4 text-sm font-medium text-zinc-900 dark:text-white">Drop images here or click to browse</p>
            <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">JPEG, PNG, WebP &middot; up to 10 MB each</p>
            <p class="mt-2 text-xs text-amber-600 dark:text-amber-400">EXIF writing is supported for JPEG files.</p>
            <input
              ref="fileInput"
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
              class="hidden"
              @change="onFileSelect"
            />
          </div>

          <div v-if="images.length" class="mt-4 flex gap-2">
            <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-trash-2" @click="clearAll">Clear all</UButton>
          </div>
        </div>

        <div class="glass-card reveal p-5 delay-200">
          <h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-white">Photos</h2>
          <p v-if="!images.length" class="mt-3 text-sm text-zinc-500 dark:text-zinc-400">No photos yet. Upload images to get started.</p>

          <ul v-else class="mt-4 space-y-3 max-h-[420px] overflow-auto pr-1">
            <li
              v-for="img in images"
              :key="img.id"
              class="flex items-center gap-3 rounded-xl border border-zinc-200/70 bg-white/60 p-2 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <img :src="img.previewUrl" :alt="img.name" class="h-14 w-14 rounded-lg object-cover bg-zinc-200 dark:bg-zinc-800" />
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-medium text-zinc-900 dark:text-white">{{ img.name }}</p>
                <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  {{ formatBytes(img.size) }}
                  <span v-if="img.geotagged" class="ml-2 text-emerald-600 dark:text-emerald-400">&bull; Geotagged</span>
                  <span v-else class="ml-2">&bull; No GPS</span>
                </p>
                <p v-if="img.error" class="mt-1 text-xs text-red-600 dark:text-red-400">{{ img.error }}</p>
              </div>
              <div class="flex items-center gap-1">
                <UButton
                  v-if="img.outputUrl"
                  icon="i-lucide-download"
                  size="xs"
                  color="primary"
                  variant="soft"
                  aria-label="Download"
                  @click="downloadOne(img)"
                />
                <UButton
                  icon="i-lucide-x"
                  size="xs"
                  color="neutral"
                  variant="ghost"
                  aria-label="Remove"
                  @click="removeImage(img.id)"
                />
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- Right: map + controls -->
      <div class="space-y-6 lg:col-span-3">
        <div class="glass-card reveal overflow-hidden delay-100">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/70 px-5 py-4 dark:border-white/10">
            <div>
              <h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-white">2. Pick a location</h2>
              <p class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">Click the map or search for a place.</p>
            </div>
            <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-locate-fixed" @click="useMyLocation">
              Use my location
            </UButton>
          </div>

          <div class="p-4 sm:p-5">
            <form class="flex gap-2" @submit.prevent="searchLocation">
              <UInput v-model="searchQuery" class="flex-1" icon="i-lucide-search" placeholder="Search a place (e.g. India Gate, Delhi)" />
              <UButton type="submit" :loading="searching" color="neutral" variant="soft">Search</UButton>
            </form>

            <div v-if="searchResults.length" class="mt-3 max-h-40 overflow-auto rounded-xl border border-zinc-200/70 bg-white/70 dark:border-white/10 dark:bg-zinc-900/70">
              <button
                v-for="(r, i) in searchResults"
                :key="i"
                type="button"
                class="block w-full px-3 py-2 text-left text-sm text-zinc-700 hover:bg-emerald-500/10 hover:text-emerald-700 dark:text-zinc-200 dark:hover:text-emerald-300"
                @click="selectResult(r)"
              >
                {{ r.display_name }}
              </button>
            </div>

            <div class="mt-4 overflow-hidden rounded-xl border border-zinc-200/70 dark:border-white/10">
              <ClientOnly>
                <div ref="mapEl" class="h-[340px] w-full sm:h-[420px]"></div>
                <template #fallback>
                  <div class="flex h-[340px] items-center justify-center bg-zinc-100 text-sm text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400 sm:h-[420px]">
                    Loading map...
                  </div>
                </template>
              </ClientOnly>
            </div>

            <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <UFormField label="Latitude">
                <UInput v-model.number="lat" type="number" step="any" min="-90" max="90" />
              </UFormField>
              <UFormField label="Longitude">
                <UInput v-model.number="lng" type="number" step="any" min="-180" max="180" />
              </UFormField>
              <UFormField label="Altitude (m)" help="Default 120 m for CBSE projects">
                <div class="flex gap-2">
                  <UInput v-model.number="altitude" type="number" step="any" class="flex-1" />
                  <UButton color="neutral" variant="ghost" size="sm" @click="altitude = 120">120</UButton>
                </div>
              </UFormField>
            </div>
          </div>
        </div>

        <div class="glass-card reveal p-5 delay-200">
          <h2 class="font-display text-lg font-semibold text-zinc-900 dark:text-white">3. Apply & download</h2>
          <p class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Writes GPS EXIF tags (latitude, longitude, altitude) into JPEG images. For PNG/WebP, download is disabled because browser EXIF writing is unreliable for those formats.
          </p>

          <div class="mt-5 flex flex-wrap gap-3">
            <UButton
              icon="i-lucide-map-pin-check"
              :loading="processing"
              :disabled="!images.length"
              @click="applyToAll"
              class="rounded-full"
            >
              Apply to all photos
            </UButton>
            <UButton
              icon="i-lucide-download"
              color="neutral"
              variant="outline"
              :disabled="!geotaggedJpegs.length"
              @click="downloadAll"
              class="rounded-full"
            >
              Download geotagged JPEGs
            </UButton>
          </div>

          <div class="mt-6 border-t border-zinc-200/70 pt-5 dark:border-white/10">
            <p class="text-sm font-medium text-zinc-900 dark:text-white">Export metadata</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <UButton size="sm" color="neutral" variant="soft" icon="i-lucide-file-spreadsheet" :disabled="!geotaggedCount" @click="exportCsv">CSV</UButton>
              <UButton size="sm" color="neutral" variant="soft" icon="i-lucide-route" :disabled="!geotaggedCount" @click="exportGpx">GPX</UButton>
              <UButton size="sm" color="neutral" variant="soft" icon="i-lucide-globe" :disabled="!geotaggedCount" @click="exportKml">KML</UButton>
            </div>
            <p v-if="status" class="mt-4 text-sm" :class="statusType === 'error' ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'">
              {{ status }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import piexif from 'piexifjs'

type ImgItem = {
  id: string
  name: string
  file: File
  size: number
  mime: string
  previewUrl: string
  outputUrl?: string
  outputName?: string
  geotagged: boolean
  lat?: number
  lng?: number
  altitude?: number
  error?: string
}

type NominatimResult = { display_name: string; lat: string; lon: string }

useSeoMeta({
  title: 'Geotag Photos Online',
  description:
    'Upload photos, pick a location on the map, and write GPS latitude, longitude and altitude into EXIF metadata. Free and private.',
})

useReveal()

const fileInput = ref<HTMLInputElement | null>(null)
const mapEl = ref<HTMLElement | null>(null)

const images = ref<ImgItem[]>([])
const dragOver = ref(false)
const processing = ref(false)
const searching = ref(false)
const searchQuery = ref('')
const searchResults = ref<NominatimResult[]>([])
const status = ref('')
const statusType = ref<'ok' | 'error'>('ok')

const lat = ref(28.6139)
const lng = ref(77.209)
const altitude = ref(120)

const geotaggedCount = computed(() => images.value.filter((i) => i.geotagged).length)
const geotaggedJpegs = computed(() => images.value.filter((i) => i.geotagged && i.outputUrl))

let map: any = null
let marker: any = null
let Lmod: any = null

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function setStatus(msg: string, type: 'ok' | 'error' = 'ok') {
  status.value = msg
  statusType.value = type
}

function isJpeg(file: File) {
  return /jpe?g/i.test(file.name) || file.type === 'image/jpeg'
}

function onFileSelect(e: Event) {
  const input = e.target as HTMLInputElement
  const files = Array.from(input.files || [])
  addFiles(files)
  input.value = ''
}

function onDrop(e: DragEvent) {
  dragOver.value = false
  const files = Array.from(e.dataTransfer?.files || [])
  addFiles(files)
}

function addFiles(files: File[]) {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp']
  for (const file of files) {
    const okType = validTypes.includes(file.type) || /\.(jpe?g|png|webp)$/i.test(file.name)
    if (!okType) {
      setStatus(`"${file.name}" is not a supported image type.`, 'error')
      continue
    }
    if (file.size > 10 * 1024 * 1024) {
      setStatus(`"${file.name}" is larger than 10 MB.`, 'error')
      continue
    }
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
    images.value.push({
      id,
      name: file.name,
      file,
      size: file.size,
      mime: file.type || 'image/jpeg',
      previewUrl: URL.createObjectURL(file),
      geotagged: false,
    })
  }
  if (files.length) setStatus('')
}

function removeImage(id: string) {
  const idx = images.value.findIndex((i) => i.id === id)
  if (idx === -1) return
  const [img] = images.value.splice(idx, 1)
  URL.revokeObjectURL(img.previewUrl)
  if (img.outputUrl) URL.revokeObjectURL(img.outputUrl)
}

function clearAll() {
  for (const img of images.value) {
    URL.revokeObjectURL(img.previewUrl)
    if (img.outputUrl) URL.revokeObjectURL(img.outputUrl)
  }
  images.value = []
  setStatus('')
}

function toDmsRational(absDeg: number): [[number, number], [number, number], [number, number]] {
  const deg = Math.floor(absDeg)
  const minFloat = (absDeg - deg) * 60
  const min = Math.floor(minFloat)
  const sec = (minFloat - min) * 60
  // Use denominator 100 for seconds for reasonable precision
  return [[deg, 1], [min, 1], [Math.round(sec * 100), 100]]
}

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}

function dataURLToBlob(dataUrl: string): Blob {
  const [meta, b64] = dataUrl.split(',')
  const mime = /data:(.*?);/.exec(meta)?.[1] || 'image/jpeg'
  const bin = atob(b64)
  const len = bin.length
  const bytes = new Uint8Array(len)
  for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i)
  return new Blob([bytes], { type: mime })
}

async function geotagJpeg(file: File, latitude: number, longitude: number, alt: number): Promise<Blob> {
  const dataUrl = await readFileAsDataURL(file)
  let exifObj: any
  try {
    exifObj = piexif.load(dataUrl)
  } catch {
    // No EXIF present; start fresh
    exifObj = { '0th': {}, Exif: {}, GPS: {}, Interop: {}, '1st': {}, thumbnail: null }
  }

  exifObj.GPS = exifObj.GPS || {}
  const latAbs = Math.abs(latitude)
  const lngAbs = Math.abs(longitude)
  exifObj.GPS[piexif.GPSIFD.GPSLatitudeRef] = latitude >= 0 ? 'N' : 'S'
  exifObj.GPS[piexif.GPSIFD.GPSLatitude] = toDmsRational(latAbs)
  exifObj.GPS[piexif.GPSIFD.GPSLongitudeRef] = longitude >= 0 ? 'E' : 'W'
  exifObj.GPS[piexif.GPSIFD.GPSLongitude] = toDmsRational(lngAbs)
  exifObj.GPS[piexif.GPSIFD.GPSAltitudeRef] = alt >= 0 ? 0 : 1
  exifObj.GPS[piexif.GPSIFD.GPSAltitude] = [Math.round(Math.abs(alt) * 100), 100]
  // Version tag
  exifObj.GPS[piexif.GPSIFD.GPSVersionID] = [2, 3, 0, 0]

  const exifBytes = piexif.dump(exifObj)
  const newDataUrl = piexif.insert(exifBytes, dataUrl)
  return dataURLToBlob(newDataUrl)
}

async function applyToAll() {
  if (!images.value.length) return
  if (!Number.isFinite(lat.value) || !Number.isFinite(lng.value)) {
    setStatus('Please enter a valid latitude and longitude.', 'error')
    return
  }
  processing.value = true
  setStatus('')
  let ok = 0
  let skipped = 0
  for (const img of images.value) {
    img.error = undefined
    if (!isJpeg(img.file)) {
      img.error = 'EXIF writing is only supported for JPEG files.'
      skipped++
      continue
    }
    try {
      const blob = await geotagJpeg(img.file, lat.value, lng.value, Number(altitude.value) || 0)
      if (img.outputUrl) URL.revokeObjectURL(img.outputUrl)
      img.outputUrl = URL.createObjectURL(blob)
      img.outputName = img.name.replace(/(\.[^.]+)?$/, '_geotagged$1')
      img.geotagged = true
      img.lat = lat.value
      img.lng = lng.value
      img.altitude = Number(altitude.value) || 0
      ok++
    } catch (e: any) {
      img.error = e?.message || 'Failed to write EXIF.'
    }
  }
  processing.value = false
  if (ok && skipped) setStatus(`Geotagged ${ok} JPEG${ok === 1 ? '' : 's'}. Skipped ${skipped} non-JPEG file${skipped === 1 ? '' : 's'}.`)
  else if (ok) setStatus(`Geotagged ${ok} photo${ok === 1 ? '' : 's'} successfully.`)
  else if (skipped) setStatus('No JPEG files to geotag. EXIF writing is supported for JPEG only.', 'error')
  else setStatus('No photos were geotagged.', 'error')
}

function downloadOne(img: ImgItem) {
  if (!img.outputUrl) return
  const a = document.createElement('a')
  a.href = img.outputUrl
  a.download = img.outputName || img.name
  document.body.appendChild(a)
  a.click()
  a.remove()
}

function downloadAll() {
  for (const img of geotaggedJpegs.value) downloadOne(img)
}

function downloadBlob(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

function exportCsv() {
  const rows = [['Filename', 'Latitude', 'Longitude', 'Altitude_m']]
  for (const img of images.value.filter((i) => i.geotagged)) {
    rows.push([img.name, String(img.lat ?? ''), String(img.lng ?? ''), String(img.altitude ?? '')])
  }
  const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
  downloadBlob(csv, 'geotagged-photos.csv', 'text/csv;charset=utf-8')
}

function exportGpx() {
  const pts = images.value.filter((i) => i.geotagged)
  const wpts = pts
    .map(
      (img) =>
        `  <wpt lat="${img.lat}" lon="${img.lng}"><ele>${img.altitude ?? 0}</ele><name>${escapeXml(img.name)}</name></wpt>`,
    )
    .join('\n')
  const gpx = `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Geotagger" xmlns="http://www.topografix.com/GPX/1/1">\n${wpts}\n</gpx>\n`
  downloadBlob(gpx, 'geotagged-photos.gpx', 'application/gpx+xml')
}

function exportKml() {
  const pts = images.value.filter((i) => i.geotagged)
  const placemarks = pts
    .map(
      (img) =>
        `    <Placemark><name>${escapeXml(img.name)}</name><Point><coordinates>${img.lng},${img.lat},${img.altitude ?? 0}</coordinates></Point></Placemark>`,
    )
    .join('\n')
  const kml = `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2">\n  <Document>\n    <name>Geotagged Photos</name>\n${placemarks}\n  </Document>\n</kml>\n`
  downloadBlob(kml, 'geotagged-photos.kml', 'application/vnd.google-earth.kml+xml')
}

function escapeXml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')
}

// --- Map ---
async function initMap() {
  if (!mapEl.value || map) return
  const leaflet = await import('leaflet')
  Lmod = leaflet.default || leaflet
  // Inject Leaflet CSS via link tag (safe for client)
  if (!document.querySelector('link[data-leaflet]')) {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
    link.setAttribute('data-leaflet', 'true')
    document.head.appendChild(link)
  }

  // Fix default marker icons when bundled
  const iconUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png'
  const iconRetinaUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png'
  const shadowUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
  const DefaultIcon = Lmod.icon({ iconUrl, iconRetinaUrl, shadowUrl, iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41] })
  Lmod.Marker.prototype.options.icon = DefaultIcon

  map = Lmod.map(mapEl.value, { zoomControl: true }).setView([lat.value, lng.value], 13)
  Lmod.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
  }).addTo(map)

  marker = Lmod.marker([lat.value, lng.value], { draggable: true }).addTo(map)
  marker.on('dragend', () => {
    const p = marker.getLatLng()
    lat.value = Number(p.lat.toFixed(7))
    lng.value = Number(p.lng.toFixed(7))
  })

  map.on('click', (e: any) => {
    lat.value = Number(e.latlng.lat.toFixed(7))
    lng.value = Number(e.latlng.lng.toFixed(7))
  })
}

watch([lat, lng], ([la, lo]) => {
  if (!marker || !map) return
  if (!Number.isFinite(la) || !Number.isFinite(lo)) return
  const cur = marker.getLatLng()
  if (Math.abs(cur.lat - la) > 0.000001 || Math.abs(cur.lng - lo) > 0.000001) {
    marker.setLatLng([la, lo])
    map.panTo([la, lo])
  }
})

async function searchLocation() {
  const q = searchQuery.value.trim()
  if (!q) {
    searchResults.value = []
    return
  }
  searching.value = true
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(q)}`, {
      headers: { Accept: 'application/json' },
    })
    if (!res.ok) throw new Error('Search failed')
    searchResults.value = (await res.json()) as NominatimResult[]
    if (!searchResults.value.length) setStatus('No results found for that location.', 'error')
  } catch (e: any) {
    setStatus(e?.message || 'Location search failed.', 'error')
  } finally {
    searching.value = false
  }
}

function selectResult(r: NominatimResult) {
  lat.value = Number(parseFloat(r.lat).toFixed(7))
  lng.value = Number(parseFloat(r.lon).toFixed(7))
  searchQuery.value = r.display_name
  searchResults.value = []
}

function useMyLocation() {
  if (!navigator.geolocation) {
    setStatus('Geolocation is not supported by this browser.', 'error')
    return
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      lat.value = Number(pos.coords.latitude.toFixed(7))
      lng.value = Number(pos.coords.longitude.toFixed(7))
      if (typeof pos.coords.altitude === 'number' && Number.isFinite(pos.coords.altitude)) {
        altitude.value = Math.round(pos.coords.altitude)
      }
      setStatus('Location updated from your device.')
    },
    () => setStatus('Could not access your location. Please allow location permission or pick a point on the map.', 'error'),
    { enableHighAccuracy: true, timeout: 10000 },
  )
}

onMounted(async () => {
  await nextTick()
  await initMap()
})

onBeforeUnmount(() => {
  try { map?.remove() } catch { /* ignore */ }
  map = null
  marker = null
  for (const img of images.value) {
    URL.revokeObjectURL(img.previewUrl)
    if (img.outputUrl) URL.revokeObjectURL(img.outputUrl)
  }
})
</script>
