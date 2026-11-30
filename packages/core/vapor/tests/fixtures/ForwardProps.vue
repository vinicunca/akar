<script setup vapor lang="ts">
import { TooltipContent, TooltipPortal, TooltipProvider, TooltipRoot, TooltipTrigger } from '#akar';
import { label } from './forwardPropsLabel';
</script>

<template>
  <TooltipProvider>
    <TooltipRoot :default-open="true">
      <TooltipTrigger id="forward-trigger">
        trigger
      </TooltipTrigger>
      <TooltipPortal>
        <TooltipContent
          id="forward-content"
          :aria-label="label"
        >
          Copy
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  </TooltipProvider>
</template>
