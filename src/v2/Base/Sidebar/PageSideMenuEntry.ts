import {ComponentContent} from '../Component';

/**
 * A declarative sidebar menu entry.
 *
 * The optional `ref` carries a project-specific payload (typically the page
 * class) that a navigate handler resolves — this keeps the entry decoupled
 * from any concrete page type.
 *
 * @template TRef the type of the optional navigation payload
 */
export type PageSideMenuEntry<TRef = unknown> = {

    /**
     * unique name (used for active marking and lookup)
     */
    name: string;

    /**
     * menu title
     */
    title?: ComponentContent;

    /**
     * icon class (e.g. 'fas fa-home')
     */
    icon?: string;

    /**
     * required ACL right (checked via the access predicate)
     */
    aclRight?: string;

    /**
     * project-specific navigation payload (e.g. the page class)
     */
    ref?: TRef;

    /**
     * sub entries (rendered as a treeview)
     */
    items?: PageSideMenuEntry<TRef>[];
};
