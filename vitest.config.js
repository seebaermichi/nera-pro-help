import { neraConfig } from '@nera-static/test-utils/vitest'

export default neraConfig({
    // every test file builds the whole site with the real CLI
    testTimeout: 60000,
    hookTimeout: 60000,
})
