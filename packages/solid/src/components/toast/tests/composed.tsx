import { Toast, Toaster, createToaster } from '@ark-ui/solid/toast'

export const ComponentUnderTest = (props: { mode: 'asChild' | 'render' }) => {
  const toaster = createToaster({ placement: 'bottom-end' })

  return (
    <div>
      <button type="button" onClick={() => toaster.create({ title: 'Title', type: 'info' })}>
        Create Toast
      </button>
      <Toaster toaster={toaster}>
        {(toast) => (
          <Toast.Root
            asChild={
              props.mode === 'asChild'
                ? (rootProps) => <section {...rootProps()} data-testid="custom-root" />
                : undefined
            }
            render={
              props.mode === 'render'
                ? (rootProps) => <section {...rootProps()} data-testid="custom-root" />
                : undefined
            }
          >
            <Toast.GhostBefore />
            <Toast.Title>{toast().title}</Toast.Title>
            <Toast.GhostAfter />
          </Toast.Root>
        )}
      </Toaster>
    </div>
  )
}
