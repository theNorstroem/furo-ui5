# Button Placement Conventions

Follows the SAP Fiori footer toolbar guideline: **the primary action comes first, Cancel / Close
always last.** Read the bar from the right edge: the last button is the way out, the emphasized one
sits right before the other actions.

## Dialog Buttons

```html
<!-- Buttons in dialogs: primary action first, Cancel last -->
<furo-ui5-dialog header-text="Confirm Action">
  <p>Are you sure you want to proceed?</p>

  <ui5-bar slot="footer" design="Footer">
    <furo-ui5-button slot="endContent" design="Emphasized">Confirm</furo-ui5-button>
    <furo-ui5-button slot="endContent" design="Transparent">Cancel</furo-ui5-button>
  </ui5-bar>
</furo-ui5-dialog>
```

## Form Buttons

```html
<!-- Form actions: Reset at the start, then primary, other actions, Cancel last -->
<ui5-bar design="Footer">
  <furo-ui5-button slot="startContent" design="Transparent">Reset</furo-ui5-button>
  <furo-ui5-button slot="endContent" design="Emphasized">Save</furo-ui5-button>
  <furo-ui5-button slot="endContent" design="Transparent">Save as Draft</furo-ui5-button>
  <furo-ui5-button slot="endContent" design="Transparent">Cancel</furo-ui5-button>
</ui5-bar>
```

## Button Order Convention

| Position | Button Type | Design |
|----------|-------------|--------|
| Start (`startContent`) | Reset, destructive side actions | `Transparent` |
| End, first | Primary action - exactly one | `Emphasized` (`Negative` for a destructive confirmation such as Delete) |
| End, after the primary | Other actions | `Transparent` |
| End, last | Cancel / Close | `Transparent` |

- Only one `Emphasized` button per bar.
- In a footer, every button except the primary one is `Transparent`.
- Step navigation keeps its reading order (Previous before Next); Cancel still goes last.
- An action that opens a dialog is not Cancel - Cancel / Close only discards and leaves.

## Button Design Usage

| Design | Usage | Example |
|--------|-------|---------|
| `Emphasized` | Primary action, one per view | Save, Submit, Create |
| `Default` | Standard actions outside a footer | Edit |
| `Transparent` | Toolbar actions; every non-primary footer action | Filter, Sort, Options, Cancel, Close |
| `Positive` | Confirm positive action | Approve, Accept |
| `Negative` | Destructive action | Delete, Reject |
| `Attention` | Warning/caution action | Override, Force |

```html
<!-- Button design examples -->
<furo-ui5-button design="Emphasized">Save Changes</furo-ui5-button>
<furo-ui5-button design="Transparent">Cancel</furo-ui5-button>
<furo-ui5-button design="Transparent" icon="filter">Filter</furo-ui5-button>
<furo-ui5-button design="Positive">Approve</furo-ui5-button>
<furo-ui5-button design="Negative">Delete</furo-ui5-button>
```

## Icon Buttons

```html
<!-- Icon-only buttons need accessible names -->
<furo-ui5-button icon="edit" design="Transparent" accessible-name="Edit item"></furo-ui5-button>
<furo-ui5-button icon="delete" design="Transparent" accessible-name="Delete item"></furo-ui5-button>

<!-- Icon with text -->
<furo-ui5-button icon="add">Add Item</furo-ui5-button>
<furo-ui5-button end-icon="slim-arrow-down">Options</furo-ui5-button>
```
