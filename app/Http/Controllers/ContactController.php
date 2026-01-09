<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ContactController extends Controller
{
    // Contact page open + data get
public function index()
{
    $contacts = Contact::all();
    // dd($contacts);

    return Inertia::render('Contact', [
        'contacts' => $contacts
    ]);
}
  // Contact form submit (insert)
 public function store(Request $request)
    {
        $request->validate([
            'name'    => 'required|string|max:100',
            'email'   => 'required|email',
            'message' => 'required|string',
        ]);
        // dd($request->all());

        Contact::create($request->only('name', 'email', 'message'));

        return redirect()->back()->with('success', 'Contact saved successfully');
}
// Update
public function edit(Request $request, $id)
{
    $request->validate([
        'name'    => 'required|string|max:100',
        'email'   => 'required|email',
        'message' => 'required|string',
    ]);

    $contact = Contact::findOrFail($id);

    $contact->update([
        'name'    => $request->name,
        'email'   => $request->email,
        'message' => $request->message,
    ]);

    return redirect()->back()->with('success', 'Contact updated successfully');
}

    // Single record delete (optional)
public function destroy($id)
    {
        Contact::findOrFail($id)->delete();

        return redirect()->back()->with('success', 'Contact deleted');
}


public function indexApi()
{
    $contacts = Contact::all();

    return response()->json([
        'status' => true,
        'message' => 'Contacts fetched successfully',
        'data' => $contacts
    ], 200);
}

public function storeApi(Request $request)
{
    $validated = $request->validate([
        'name'    => 'required|string|max:100',
        'email'   => 'required|email',
        'message' => 'required|string',
    ]);

    $contact = Contact::create($validated);

    return response()->json([
        'status' => true,
        'message' => 'Contact saved successfully',
        'data' => $contact
    ], 201);
}

public function editApi(Request $request, $id)
    {
        $validated = $request->validate([
            'name'    => 'required|string|max:100',
            'email'   => 'required|email',
            'message' => 'required|string',
        ]);

        $contact = Contact::find($id);

        if (!$contact) {
            return response()->json([
                'status'  => false,
                'message' => 'Contact not found'
            ], 404);
        }

        $contact->update($validated);

        return response()->json([
            'status'  => true,
            'message' => 'Contact updated successfully',
            'data'    => $contact
        ], 200);
}

public function destroyApi($id)
    {
        $contact = Contact::find($id);

        if (!$contact) {
            return response()->json([
                'status'  => false,
                'message' => 'Contact not found'
            ], 404);
        }

        $contact->delete();

        return response()->json([
            'status'  => true,
            'message' => 'Contact deleted successfully'
        ], 200);
}

}
