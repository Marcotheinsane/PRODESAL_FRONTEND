<template>
  <div class="group card">
    <div class="card-content">
      <p class="card-title">{{ title }}</p>
      <p class="card-value">{{ value }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    default: 0
  }
})
</script>

<style scoped>
.card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-left: 4px solid #10b981;
  position: relative;
}

.card::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, transparent 100%);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s;
}

.card:hover {
  box-shadow: 0 8px 24px rgba(16, 185, 129, 0.12);
  transform: translateY(-4px);
}

.card:hover::before {
  opacity: 1;
}

.card-content {
  padding: 1.75rem;
}

.card-title {
  margin: 0;
  color: #6b7280;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.6px;
}

.card-value {
  margin: 0.75rem 0 0 0;
  color: #10b981;
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.5px;
}
</style>
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  color: #1B6B4A;
}
</style>