'use client'
import { Format } from '@ark-ui/react/format'
import { VStack } from 'styled-system/jsx'
import { Heading } from '~/components/ui/heading'
import { Text } from '~/components/ui/text'

export const Demo = () => {
  return (
    <VStack gap="1">
      <Heading size="5xl" as="div">
        <Format.Number value={120000} formatNotation="compact" />
      </Heading>
      <Text>downloads per month</Text>
    </VStack>
  )
}
